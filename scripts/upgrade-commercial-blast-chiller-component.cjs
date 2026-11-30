'use strict';
/**
 * Upgrade CommercialBlastChillerSporeModeler.astro to full elevated consumer tool standards:
 * - Complete 5-language Dict UI strings (including sliders panel & initial defaults)
 * - ITEM_I18N (5 languages: en, es, pt, zh-cn, ja) for all 4 data arrays + table fields
 * - JS_STATUS_I18N (5 languages: en, es, pt, zh-cn, ja) for all dynamic calculations & audit report
 * - localizedData object preserving rawRiskLevel for badge styling
 * - Related Cold-Chain & Cooling Safety Tools cross-link strip (5 languages)
 * - Dynamic script using define:vars={{ modelData: localizedData, dict: d, jsI18n, toolUrl }}
 */
const fs = require('fs');
const path = require('path');

const compPath = path.join(__dirname, '../src/components/CommercialBlastChillerSporeModeler.astro');
let src = fs.readFileSync(compPath, 'utf8');

// Ensure idempotency: if already upgraded, restore or inspect cleanly
if (src.includes('const ITEM_I18N') && src.includes('const JS_STATUS_I18N')) {
  console.log('ℹ️ CommercialBlastChillerSporeModeler.astro already has ITEM_I18N & JS_STATUS_I18N — re-checking structure');
}

// 1. Add missing Dict interface fields and per-locale values
const EXTRA_DICT_INTERFACE = `  slidersTitle: string;
  slidersSub: string;
  defaultStatusPill: string;
  defaultPulldownSub: string;
  defaultDangerSub: string;
  defaultClostridiumSub: string;
  defaultCereusVal: string;
  defaultCereusSub: string;
  defaultFrostVal: string;
  defaultFrostSub: string;
  defaultAerosolVal: string;
  defaultAerosolSub: string;
  defaultPrimaryRisk: string;
  defaultMechanisms: string;
  defaultMitigations: string;
  copyReportBtn: string;
  copiedFeedback: string;`;

if (!src.includes('slidersTitle: string;')) {
  src = src.replace(
    /  copyReportBtn: string;\r?\n  copiedFeedback: string;/,
    EXTRA_DICT_INTERFACE
  );

  const EXTRA_DICT_VALUES = {
    en: `    slidersTitle: "Fine-Tuning Operational Variables",
    slidersSub: "Adjust physical velocities, thermal setpoints, and layer depths",
    defaultStatusPill: "COMPLIANT: 90-MIN PULL-DOWN OK",
    defaultPulldownSub: "Target: ≤ 90 min (UK/ECFA)",
    defaultDangerSub: "FDA CCP Limit: ≤ 120 min",
    defaultClostridiumSub: "Safe limit: < 1.0 log₁₀",
    defaultCereusVal: "LOW / NEGLIGIBLE",
    defaultCereusSub: "Cereulide emetic toxin kinetics",
    defaultFrostVal: "145 g / batch",
    defaultFrostSub: "Latent vapor condensation on fins",
    defaultAerosolVal: "LOW (18 / 100)",
    defaultAerosolSub: "Listeria monocytogenes fan dispersal",
    defaultPrimaryRisk: "Standard operational mode with controlled convective pull-down. Minimal risk of Clostridium perfringens or Bacillus cereus germination.",
    defaultMechanisms: "High-velocity laminar flow (4.5 m/s) strips the stagnant boundary layer, maintaining an elevated convective heat transfer coefficient. Shallow 50 mm geometry keeps the internal Biot number low, allowing rapid heat flux from core to surface.",
    defaultMitigations: "Maintain 50 mm perforated stainless covers during blast chill cycles. Schedule daily warm water drain flush and enzymatic coil sanitization to prevent psychrotrophic Listeria colonization.",`,
    es: `    slidersTitle: "Ajuste Fino de Variables Operativas",
    slidersSub: "Ajuste velocidades físicas del aire, temperaturas de consigna y espesor de capa",
    defaultStatusPill: "CONFORME: ABATIMIENTO ≤ 90 MIN OK",
    defaultPulldownSub: "Objetivo: ≤ 90 min (UK/ECFA)",
    defaultDangerSub: "Límite PCC FDA: ≤ 120 min",
    defaultClostridiumSub: "Límite seguro: < 1,0 log₁₀",
    defaultCereusVal: "BAJO / DESPRECIABLE",
    defaultCereusSub: "Cinética de toxina emética cereulida",
    defaultFrostVal: "145 g / lote",
    defaultFrostSub: "Condensación latente de vapor en aletas",
    defaultAerosolVal: "BAJO (18 / 100)",
    defaultAerosolSub: "Dispersión por ventilador de Listeria monocytogenes",
    defaultPrimaryRisk: "Modo operativo estándar con abatimiento convectivo controlado. Riesgo mínimo de germinación de Clostridium perfringens o Bacillus cereus.",
    defaultMechanisms: "El flujo laminar de alta velocidad (4,5 m/s) elimina la capa límite estancada, manteniendo un coeficiente convectivo elevado. La geometría poco profunda de 50 mm conserva bajo el número de Biot.",
    defaultMitigations: "Mantenga tapas perforadas de acero inoxidable de 50 mm durante los ciclos. Programe lavado diario del drenaje y desinfección enzimática de las bobinas contra Listeria.",`,
    pt: `    slidersTitle: "Ajuste Fino das Variáveis Operacionais",
    slidersSub: "Ajuste velocidades físicas do ar, temperaturas de operação e espessura da camada",
    defaultStatusPill: "CONFORME: RESFRIAMENTO ≤ 90 MIN OK",
    defaultPulldownSub: "Meta: ≤ 90 min (UK/ECFA)",
    defaultDangerSub: "Limite PCC FDA: ≤ 120 min",
    defaultClostridiumSub: "Limite seguro: < 1,0 log₁₀",
    defaultCereusVal: "BAIXO / DESPREZÍVEL",
    defaultCereusSub: "Cinética da toxina emética cereulida",
    defaultFrostVal: "145 g / lote",
    defaultFrostSub: "Condensação latente de vapor nas aletas",
    defaultAerosolVal: "BAIXO (18 / 100)",
    defaultAerosolSub: "Dispersão por ventilador de Listeria monocytogenes",
    defaultPrimaryRisk: "Modo operacional padrão com resfriamento convectivo controlado. Risco mínimo de germinação de Clostridium perfringens ou Bacillus cereus.",
    defaultMechanisms: "O fluxo laminar em alta velocidade (4,5 m/s) rompe a camada limite estagnada, mantendo elevado coeficiente convectivo. A profundidade rasa de 50 mm mantém baixo o número de Biot.",
    defaultMitigations: "Mantenha tampas perfuradas de inox de 50 mm durante os ciclos. Agende descarga diária do dreno e sanitização enzimática da serpentina contra Listeria.",`,
    'zh-cn': `    slidersTitle: "运行工程参数微调",
    slidersSub: "实时调节表面风速、冷室设定温度与餐盘装填物理厚度",
    defaultStatusPill: "合规：90分钟急冷达标",
    defaultPulldownSub: "目标：≤ 90 分钟（英国ECFA标准）",
    defaultDangerSub: "FDA关键控制点上限：≤ 120 分钟",
    defaultClostridiumSub: "安全限值：< 1.0 log₁₀",
    defaultCereusVal: "低 / 可忽略",
    defaultCereusSub: "蜡样芽孢杆菌催吐毒素动力学",
    defaultFrostVal: "145 克 / 批次",
    defaultFrostSub: "盘管翅片水分潜热凝华结霜量",
    defaultAerosolVal: "低风险 (18 / 100)",
    defaultAerosolSub: "单增李斯特菌风机生物气溶胶扩散",
    defaultPrimaryRisk: "受控强对流急冷标准运行模式。产气荚膜梭菌或蜡样芽孢杆菌萌发风险极低。",
    defaultMechanisms: "4.5 m/s 高速层流冲刷食品表面滞留热边界层，维持高对流换热系数；50 mm 浅盘装填控制低毕奥数，确保热量迅速从中心导出。",
    defaultMitigations: "急冷全程保持使用50毫米微孔不锈钢专用盖。每日安排温水冲洗冷凝水排水盘及酶制剂清洗蒸发器翅片，防止李斯特菌定植。",`,
    ja: `    slidersTitle: "運転エンジニアリング変数微調整",
    slidersSub: "通過風速・庫内設定温度・盛り付け層厚をリアルタイム調整",
    defaultStatusPill: "適合：90分急冷プルダウン達成",
    defaultPulldownSub: "目標：≤ 90分（英国ECFA基準）",
    defaultDangerSub: "FDA CCP上限：≤ 120分",
    defaultClostridiumSub: "安全限界：< 1.0 log₁₀",
    defaultCereusVal: "低リスク / 無視可能",
    defaultCereusSub: "セレウリド嘔吐毒素生成速度論",
    defaultFrostVal: "145 g / バッチ",
    defaultFrostSub: "フィン表面への潜熱水蒸気着霜負荷",
    defaultAerosolVal: "低リスク (18 / 100)",
    defaultAerosolSub: "リステリア菌ファン飛散エアロゾル",
    defaultPrimaryRisk: "制御された対流プルダウンによる標準適合運転モードです。ウェルシュ菌およびセレウス菌の発芽リスクは最小限に抑えられています。",
    defaultMechanisms: "4.5 m/sの高速層流が熱的境界層を剥離し高い対流熱伝達率を維持します。50 mm浅型パンによりビオ数が低く保たれ、中心部から表面へ迅速に放熱します。",
    defaultMitigations: "急冷サイクル中は50 mm穴あきステンレス蓋を維持してください。好冷性リステリア菌の定着を防ぐため、毎日のドレンパン温水洗浄と酵素コイル除菌を実施してください。",`
  };

  src = src.replace(
    /(copyReportBtn: "Copy Complete Blast Chiller Audit Report")/,
    `${EXTRA_DICT_VALUES.en}\n    $1`
  );
  src = src.replace(
    /(copyReportBtn: "Copiar Informe Técnico de Auditoría APPCC")/,
    `${EXTRA_DICT_VALUES.es}\n    $1`
  );
  src = src.replace(
    /(copyReportBtn: "Copiar Relatório de Auditoria APPCC")/,
    `${EXTRA_DICT_VALUES.pt}\n    $1`
  );
  src = src.replace(
    /(copyReportBtn: "复制急冻柜热工与微生物安全审计报告")/,
    `${EXTRA_DICT_VALUES['zh-cn']}\n    $1`
  );
  src = src.replace(
    /(copyReportBtn: "完全急冷監査レポートをクリップボードにコピー")/,
    `${EXTRA_DICT_VALUES.ja}\n    $1`
  );
}

// 2. Build ITEM_I18N and JS_STATUS_I18N
const ITEM_I18N_CODE = `
const ITEM_I18N: Record<SupportedLanguage, {
  blastChillerArchitectures: Record<string, { name: string; defrostType: string; baselineAerosolRisk: string }>;
  foodMatrixProfiles: Record<string, { name: string }>;
  panDepthAndCoveringOptions: Record<string, { name: string }>;
  evaporatorFrostAndDefrostStates: Record<string, { name: string }>;
}> = {
  en: {
    blastChillerArchitectures: {
      heavy_duty_roll_in_blast_chiller: {
        name: "Heavy-Duty Roll-In Blast Chiller (Electrolux / Irinox MultiFresh, 20-Pan GN 2/1 Trolley, 120 kg Capacity, 5.5 kW)",
        defrostType: "Modulated Reverse-Cycle Hot Gas Defrost with Heated Condensate Vaporizer",
        baselineAerosolRisk: "LOW (With daily automated UV-C sanitation and stainless baffle traps)"
      },
      reach_in_10_pan_commercial_chiller: {
        name: "Standard Reach-In Commercial Blast Chiller (Traulsen / Williams 10-Pan GN 1/1, 45 kg Capacity, 2.4 kW)",
        defrostType: "Timed Electric Resistance Heater with Drain Pan Thermostat",
        baselineAerosolRisk: "MODERATE (Requires regular manual drain pan sanitization to prevent Listeria biofilms)"
      },
      compact_countertop_5_pan_chiller: {
        name: "Compact Countertop 5-Pan Blast Chiller (Master-Bilt / Hoshizaki 5-Pan GN 1/1, 18 kg Capacity, 1.1 kW)",
        defrostType: "Off-Cycle Fan Air Defrost (Ambient Room Air Draw)",
        baselineAerosolRisk: "MODERATE (Narrow fin pitch prone to rapid moisture frost choking during hot food loading)"
      },
      industrial_continuous_spiral_tunnel: {
        name: "Continuous Industrial Spiral Chilling Tunnel (GEA / Frigoscandia 500 kg/hr Continuous Conveyor)",
        defrostType: "Sequential Defrost During Run (Continuous Ammonia / CO2 Cascade)",
        baselineAerosolRisk: "LOW (Continuous Clean-In-Place CIP chemical misting & HEPA intake filters)"
      },
      aged_compromised_chiller_neglect: {
        name: "Aged 12-Year-Old Chiller with Choked Evaporator (Bent Fins, Sluggish Fans, Microbial Slime in Drain Pan)",
        defrostType: "Defective Thermostat Manual Off-Cycle Defrost",
        baselineAerosolRisk: "CRITICAL (Severe Listeria & fungal aerosol dispersal hazard every fan cycle)"
      }
    },
    foodMatrixProfiles: {
      dense_viscous_beef_stew: { name: "Dense Viscous Beef Stew / Demi-Glace (High Gelatin & Protein, Viscous Matrix)" },
      cooked_bulk_starch_rice_potatoes: { name: "Cooked Bulk Starch (Jasmine Rice / Mashed Potatoes, Dense Bed with Micro-Air Pockets)" },
      whole_muscle_braised_roast: { name: "Whole-Muscle Braised Roast (5 kg Beef Chuck / Pork Loin, Dense Fibrous Mass)" },
      poultry_bone_stock_broth: { name: "Poultry Bone Broth / Clear Stock (Low Viscosity, Rapid Liquid Heat Convection)" },
      dense_casserole_lasagna_tray: { name: "Dense Multi-Layer Baked Lasagna / Shepherds Pie (Stratified Fat & Pasta Matrix)" }
    },
    panDepthAndCoveringOptions: {
      shallow_25mm_uncovered: { name: "Shallow 25 mm (1-Inch) Gastronorm Pan - Uncovered (Rapid Evaporative Cooling)" },
      standard_50mm_perforated_lid: { name: "Standard 50 mm (2-Inch) GN Pan - Perforated Blast Chiller Lid (Sanitary Standard)" },
      deep_65mm_tight_foil: { name: "Deep 65 mm (2.5-Inch) GN Pan - Tightly Crimped Heavy Aluminum Foil" },
      overloaded_100mm_plastic_wrap: { name: "Overloaded 100 mm (4-Inch) Deep Hotel Pan - Plastic Film Wrapped (High HACCP Risk)" },
      massive_150mm_stockpot_bulk: { name: "Massive 150 mm (6-Inch) Bulk Hotel Pan / 20-Liter Stockpot (Illegal HACCP Practice)" }
    },
    evaporatorFrostAndDefrostStates: {
      pristine_clean_fins: { name: "Pristine Sanitized Evaporator (0 mm Frost, 100% Air Velocity, Antimicrobial Coating)" },
      light_frost_buildup: { name: "Light Rime Frost Layer (1.0 mm Frost, 12% Airflow Loss, Normal Continuous Cycle)" },
      moderate_choked_frost: { name: "Moderate Choked Frost (2.5 mm Frost, 38% Airflow Throttling, Increased Bypass)" },
      heavy_ice_solid_pack: { name: "Heavy Solid Ice Pack (4.5 mm Solid Ice Encasement, 65% Airflow Loss, Compressor Strain)" },
      active_hot_gas_defrost_biofilm: { name: "Active Hot-Gas Defrost with Slime Contaminated Drain Pan (14°C Coil Reheat Phase)" }
    }
  },
  es: {
    blastChillerArchitectures: {
      heavy_duty_roll_in_blast_chiller: {
        name: "Abatidor Roll-In de Alto Rendimiento (Electrolux / Irinox MultiFresh, Carro 20 Bandejas GN 2/1, 120 kg, 5,5 kW)",
        defrostType: "Desescarche Modulado por Gas Caliente Inverso con Vaporizador de Condensados",
        baselineAerosolRisk: "BAJO (Con desinfección UV-C automatizada diaria y deflectores de acero inoxidable)"
      },
      reach_in_10_pan_commercial_chiller: {
        name: "Abatidor Vertical Comercial Estándar (Traulsen / Williams 10 Bandejas GN 1/1, 45 kg, 2,4 kW)",
        defrostType: "Resistencia Eléctrica Temporizada con Termostato en Bandeja de Drenaje",
        baselineAerosolRisk: "MODERADO (Requiere desinfección manual frecuente del drenaje contra biopelículas de Listeria)"
      },
      compact_countertop_5_pan_chiller: {
        name: "Abatidor Compacto de Encimera 5 Bandejas (Master-Bilt / Hoshizaki 5 Bandejas GN 1/1, 18 kg, 1,1 kW)",
        defrostType: "Desescarche por Aire de Ventilador en Parada (Aire Ambiente)",
        baselineAerosolRisk: "MODERADO (Paso estrecho entre aletas propenso a obstrucción rápida por escarcha)"
      },
      industrial_continuous_spiral_tunnel: {
        name: "Túnel Industrial Espiral de Enfriamiento Continuo (GEA / Frigoscandia 500 kg/h)",
        defrostType: "Desescarche Secuencial en Marcha (Cascada Continua Amoníaco / CO2)",
        baselineAerosolRisk: "BAJO (Nebulización química CIP continua y filtros de admisión HEPA)"
      },
      aged_compromised_chiller_neglect: {
        name: "Abatidor Antiguo (12 Años) con Evaporador Obstruido (Aletas Dobladas, Ventilador Lento, Limo Microbiano)",
        defrostType: "Desescarche Manual por Parada con Termostato Defectuoso",
        baselineAerosolRisk: "CRÍTICO (Peligro grave de dispersión de Listeria y esporas fúngicas en cada ciclo)"
      }
    },
    foodMatrixProfiles: {
      dense_viscous_beef_stew: { name: "Estofado Denso de Ternera / Demi-Glace (Alto Colágeno y Proteína, Matriz Viscosa)" },
      cooked_bulk_starch_rice_potatoes: { name: "Almidón Cocido a Granel (Arroz Jazmín / Puré de Patata, Lecho Denso con Microbolsas de Aire)" },
      whole_muscle_braised_roast: { name: "Asado de Pieza Entera Estofada (5 kg Aguja de Ternera / Lomo de Cerdo, Masa Fibrosa Densa)" },
      poultry_bone_stock_broth: { name: "Caldo de Huesos de Ave / Fondo Claro (Baja Viscosidad, Convección Líquida Rápida)" },
      dense_casserole_lasagna_tray: { name: "Lasaña Horneada Multicapa / Pastel de Carne (Matriz Estratificada de Grasa y Pasta)" }
    },
    panDepthAndCoveringOptions: {
      shallow_25mm_uncovered: { name: "Bandeja GN Plana 25 mm (1 Pulgada) - Destapada (Enfriamiento Evaporativo Rápido)" },
      standard_50mm_perforated_lid: { name: "Bandeja GN Estándar 50 mm (2 Pulgadas) - Tapa Perforada de Abatidor (Estándar Sanitario)" },
      deep_65mm_tight_foil: { name: "Bandeja GN Honda 65 mm (2,5 Pulgadas) - Papel de Aluminio Grueso Sellado" },
      overloaded_100mm_plastic_wrap: { name: "Bandeja Sobrecargada 100 mm (4 Pulgadas) - Envuelta en Film Plástico (Alto Riesgo APPCC)" },
      massive_150mm_stockpot_bulk: { name: "Olla/Bandeja Masiva 150 mm (6 Pulgadas) / Marmita 20 L (Práctica APPCC Ilegal)" }
    },
    evaporatorFrostAndDefrostStates: {
      pristine_clean_fins: { name: "Evaporador Impecable Desinfectado (0 mm Escarcha, 100% Velocidad de Aire, Recubrimiento Antimicrobiano)" },
      light_frost_buildup: { name: "Capa Ligera de Escarcha Rime (1,0 mm Escarcha, 12% Pérdida de Caudal, Ciclo Normal)" },
      moderate_choked_frost: { name: "Escarcha Moderada Obstructiva (2,5 mm Escarcha, 38% Estrangulamiento de Aire, Desvío Lateral)" },
      heavy_ice_solid_pack: { name: "Bloque de Hielo Sólido Pesado (4,5 mm Hielo Macizo, 65% Pérdida de Aire, Sobrecarga del Compresor)" },
      active_hot_gas_defrost_biofilm: { name: "Desescarche Activo por Gas Caliente con Bandeja de Drenaje con Limo (Fase 14°C)" }
    }
  },
  pt: {
    blastChillerArchitectures: {
      heavy_duty_roll_in_blast_chiller: {
        name: "Ultracongelador Roll-In Pesado (Electrolux / Irinox MultiFresh, Carro 20 Cubas GN 2/1, 120 kg, 5,5 kW)",
        defrostType: "Degelo Modulado por Gás Quente Reverso com Vaporizador de Condensado",
        baselineAerosolRisk: "BAIXO (Com sanitização UV-C automatizada diária e defletores em aço inox)"
      },
      reach_in_10_pan_commercial_chiller: {
        name: "Ultracongelador Vertical Comercial Padrão (Traulsen / Williams 10 Cubas GN 1/1, 45 kg, 2,4 kW)",
        defrostType: "Resistência Elétrica Temporizada com Termostato na Calha de Dreno",
        baselineAerosolRisk: "MODERADO (Exige higienização manual frequente da calha contra biofilmes de Listeria)"
      },
      compact_countertop_5_pan_chiller: {
        name: "Ultracongelador Compacto de Bancada 5 Cubas (Master-Bilt / Hoshizaki 5 Cubas GN 1/1, 18 kg, 1,1 kW)",
        defrostType: "Degelo a Ar por Ventilador em Parada (Ar Ambiente)",
        baselineAerosolRisk: "MODERADO (Espaçamento estreito de aletas propenso a obstrução rápida por geada)"
      },
      industrial_continuous_spiral_tunnel: {
        name: "Túnel Industrial Espiral de Resfriamento Contínuo (GEA / Frigoscandia 500 kg/h)",
        defrostType: "Degelo Sequencial em Operação (Cascata Contínua de Amônia / CO2)",
        baselineAerosolRisk: "BAIXO (Nebulização química CIP contínua e filtros HEPA na admissão)"
      },
      aged_compromised_chiller_neglect: {
        name: "Ultracongelador Antigo (12 Anos) com Serpentina Obstruída (Aletas Amassadas, Ventilador Lento, Limo Microbiano)",
        defrostType: "Degelo Manual por Parada com Termostato Defeituoso",
        baselineAerosolRisk: "CRÍTICO (Risco severo de dispersão de aerossóis de Listeria e fungos a cada ciclo)"
      }
    },
    foodMatrixProfiles: {
      dense_viscous_beef_stew: { name: "Ensopado Denso de Carne / Demi-Glace (Alto Colágeno e Proteína, Matriz Viscosa)" },
      cooked_bulk_starch_rice_potatoes: { name: "Amido Cozido a Granel (Arroz Jasmim / Purê de Batata, Leito Denso com Microbolhas)" },
      whole_muscle_braised_roast: { name: "Assado de Peça Inteira Braseada (5 kg Acém / Lombo Suíno, Massa Fibrosa Densa)" },
      poultry_bone_stock_broth: { name: "Caldo de Ossos de Ave / Fundo Claro (Baixa Viscosidade, Convecção Líquida Rápida)" },
      dense_casserole_lasagna_tray: { name: "Lasanha Assada em Camadas / Escondidinho (Matriz Estratificada de Gordura e Massa)" }
    },
    panDepthAndCoveringOptions: {
      shallow_25mm_uncovered: { name: "Cuba GN Rasa 25 mm (1 Polegada) - Sem Tampa (Resfriamento Evaporativo Rápido)" },
      standard_50mm_perforated_lid: { name: "Cuba GN Padrão 50 mm (2 Polegadas) - Tampa Perfurada para Ultracongelador (Padrão Sanitário)" },
      deep_65mm_tight_foil: { name: "Cuba GN Funda 65 mm (2,5 Polegadas) - Papel Alumínio Grosso Bem Vedado" },
      overloaded_100mm_plastic_wrap: { name: "Cuba Sobrecarregada 100 mm (4 Polegadas) - Filme Plástico Vedado (Alto Risco APPCC)" },
      massive_150mm_stockpot_bulk: { name: "Cuba/Caldeirão Maciço 150 mm (6 Polegadas) / Panela 20 L (Prática APPCC Proibida)" }
    },
    evaporatorFrostAndDefrostStates: {
      pristine_clean_fins: { name: "Evaporador Impecável Sanitizado (0 mm Gelo, 100% Velocidade do Ar, Revestimento Antimicrobiano)" },
      light_frost_buildup: { name: "Camada Leve de Geada (1,0 mm Gelo, 12% Perda de Vazão, Ciclo Contínuo Normal)" },
      moderate_choked_frost: { name: "Geada Moderada Obstrutiva (2,5 mm Gelo, 38% Estrangulamento de Ar, Desvio Lateral)" },
      heavy_ice_solid_pack: { name: "Bloco de Gelo Sólido Pesado (4,5 mm Gelo Maciço, 65% Perda de Vazão, Sobrecarga do Compressor)" },
      active_hot_gas_defrost_biofilm: { name: "Degelo Ativo a Gás Quente com Calha Contaminada por Biofilme (Fase de Reaquecimento 14°C)" }
    }
  },
  'zh-cn': {
    blastChillerArchitectures: {
      heavy_duty_roll_in_blast_chiller: {
        name: "重型推车步入式急冻柜（Electrolux / Irinox MultiFresh，20层 GN 2/1 台车，120 kg，5.5 kW）",
        defrostType: "调幅逆循环热气除霜配加热冷凝水蒸发器",
        baselineAerosolRisk: "低风险（配备每日自动UV-C紫外杀菌与不锈钢挡水板）"
      },
      reach_in_10_pan_commercial_chiller: {
        name: "标准10盘商用立式急冻柜（Traulsen / Williams 10盘 GN 1/1，45 kg，2.4 kW）",
        defrostType: "定时电热丝除霜配集水盘温控开关",
        baselineAerosolRisk: "中度风险（需定期人工清洗消毒排水盘以防李斯特菌生物膜）"
      },
      compact_countertop_5_pan_chiller: {
        name: "紧凑型5盘台式急冻柜（Master-Bilt / Hoshizaki 5盘 GN 1/1，18 kg，1.1 kW）",
        defrostType: "停机风机自然风融霜（引入室内环境空气）",
        baselineAerosolRisk: "中度风险（窄翅片间距在放入热食水汽时极易结霜堵塞）"
      },
      industrial_continuous_spiral_tunnel: {
        name: "连续工业螺旋式急冷隧道（GEA / Frigoscandia 500 kg/小时连续输送）",
        defrostType: "运行期顺序除霜（连续氨 / 二氧化碳复叠制冷）",
        baselineAerosolRisk: "低风险（连续原位CIP化学喷雾清洗与HEPA高效进风过滤）"
      },
      aged_compromised_chiller_neglect: {
        name: "12年老旧失修急冻柜（蒸发器翅片变形、风机老化降速、排水盘滋生微生物黏液）",
        defrostType: "温控失效手动停机化霜",
        baselineAerosolRisk: "极危风险（每次风机启动均造成严重李斯特菌与真菌气溶胶扩散）"
      }
    },
    foodMatrixProfiles: {
      dense_viscous_beef_stew: { name: "浓稠高黏度炖牛肉 / 浓肉汁（高明胶与高蛋白粘稠基质）" },
      cooked_bulk_starch_rice_potatoes: { name: "大份熟淀粉食品（茉莉香米饭 / 土豆泥，高密度微气孔绝热层）" },
      whole_muscle_braised_roast: { name: "整块炖烤大块肉类（5 kg 牛肩胛 / 猪里脊，致密纤维组织块）" },
      poultry_bone_stock_broth: { name: "清亮禽骨高汤 / 清汤（低黏度，液态内部快速对流传热）" },
      dense_casserole_lasagna_tray: { name: "多层烘烤千层意面 / 肉酱派（油脂层与面皮分层阻热基质）" }
    },
    panDepthAndCoveringOptions: {
      shallow_25mm_uncovered: { name: "25毫米（1英寸）浅口GN餐盘 - 无盖敞口（极速表面蒸发降温）" },
      standard_50mm_perforated_lid: { name: "50毫米（2英寸）标准GN餐盘 - 专用微孔不锈钢急冻盖（卫生黄金标准）" },
      deep_65mm_tight_foil: { name: "65毫米（2.5英寸）深盘 - 紧裹重型铝箔密封（锁水阻热临界态）" },
      overloaded_100mm_plastic_wrap: { name: "100毫米（4英寸）过厚装填餐盘 - 保鲜膜紧封（高HACCP违规风险）" },
      massive_150mm_stockpot_bulk: { name: "150毫米（6英寸）超深餐盘 / 20升大汤桶（严重违背HACCP规范）" }
    },
    evaporatorFrostAndDefrostStates: {
      pristine_clean_fins: { name: "洁净无菌蒸发器翅片（0 mm霜层，100%额定风速，抗菌亲水涂层）" },
      light_frost_buildup: { name: "轻微白霜层（1.0 mm霜厚，风量损失12%，正常连续循环）" },
      moderate_choked_frost: { name: "中度霜堵阻塞（2.5 mm霜厚，循环风量骤降38%，旁通漏风加剧）" },
      heavy_ice_solid_pack: { name: "重度实心冰壳包覆（4.5 mm厚冰层，风量损失65%，压缩机严重过载）" },
      active_hot_gas_defrost_biofilm: { name: "热气除霜运行期叠加污染集水盘黏液（盘管回温至14°C气溶胶高发期）" }
    }
  },
  ja: {
    blastChillerArchitectures: {
      heavy_duty_roll_in_blast_chiller: {
        name: "大型カートイン式ブラストチラー（Electrolux / Irinox MultiFresh、GN 2/1 20段カート、120 kg、5.5 kW）",
        defrostType: "加熱ドレン蒸発器付き変調リバースホットガス除霜",
        baselineAerosolRisk: "低リスク（毎日の自動UV-C殺菌およびステンレスバッフル装備時）"
      },
      reach_in_10_pan_commercial_chiller: {
        name: "標準リーチイン式業務用ブラストチラー（Traulsen / Williams 10段 GN 1/1、45 kg、2.4 kW）",
        defrostType: "ドレンパンサーモスタット付きタイマー電気ヒーター除霜",
        baselineAerosolRisk: "中リスク（リステリアバイオフィルム防止のため定期的な手動ドレン洗浄が必要）"
      },
      compact_countertop_5_pan_chiller: {
        name: "卓上・アンダーカウンター5段急冷機（Master-Bilt / Hoshizaki 5段 GN 1/1、18 kg、1.1 kW）",
        defrostType: "オフサイクルファン送風除霜（室内外気導入方式）",
        baselineAerosolRisk: "中リスク（狭ピッチフィンのため高温蒸気による着霜閉塞を起こしやすい）"
      },
      industrial_continuous_spiral_tunnel: {
        name: "連続工業用スパイラル急速冷却トンネル（GEA / Frigoscandia 500 kg/時）",
        defrostType: "運転中順次自動除霜（連続アンモニア / CO2カスケード）",
        baselineAerosolRisk: "低リスク（連続CIP定置薬液ミスト洗浄およびHEPA給気フィルター装備）"
      },
      aged_compromised_chiller_neglect: {
        name: "12年経過・整備不良チラー（フィン潰れ・ファン劣化・ドレンパン微生物スライム汚染）",
        defrostType: "サーモスタット不良手動オフサイクル除霜",
        baselineAerosolRisk: "重大危険（ファン起動毎にリステリア菌・真菌バイオエアロゾルが庫内に飛散）"
      }
    },
    foodMatrixProfiles: {
      dense_viscous_beef_stew: { name: "高粘度ビーフシチュー / ドミグラスソース（高ゼラチン・高タンパク粘性基質）" },
      cooked_bulk_starch_rice_potatoes: { name: "大容量炊飯米 / マッシュポテト（微細気泡を含む高断熱デンプン層）" },
      whole_muscle_braised_roast: { name: "塊肉ブレゼ・ロースト（5 kg 牛肩ロース / 豚ロース、高密度筋繊維塊）" },
      poultry_bone_stock_broth: { name: "清澄鶏ガラ・ボーンブロス（低粘度液体、内部対流伝熱が迅速）" },
      dense_casserole_lasagna_tray: { name: "多層ベイクドラザニア / シェパーズパイ（脂肪層とパスタの積層断熱構造）" }
    },
    panDepthAndCoveringOptions: {
      shallow_25mm_uncovered: { name: "25 mm（1インチ）浅型GNパン - 蓋なし（最大気化潜熱冷却）" },
      standard_50mm_perforated_lid: { name: "50 mm（2インチ）標準GNパン - 穴あき専用チラー蓋（HACCP標準）" },
      deep_65mm_tight_foil: { name: "65 mm（2.5インチ）深型GNパン - 厚手アルミホイル密閉（冷却遅延境界）" },
      overloaded_100mm_plastic_wrap: { name: "100 mm（4インチ）過積載ホテルパン - ラップ密閉（重大HACCPハザード）" },
      massive_150mm_stockpot_bulk: { name: "150 mm（6インチ）深型寸胴 / 20 L鍋ごと投入（HACCP違反行為）" }
    },
    evaporatorFrostAndDefrostStates: {
      pristine_clean_fins: { name: "清浄除菌済み蒸発器コイル（霜厚 0 mm、風速100%、抗菌親水コート）" },
      light_frost_buildup: { name: "軽微な着霜層（霜厚 1.0 mm、風量12%減、通常連続運転域）" },
      moderate_choked_frost: { name: "中度フロスト閉塞（霜厚 2.5 mm、風量38%絞込み、バイパス流増加）" },
      heavy_ice_solid_pack: { name: "重度氷結ブロック（霜厚 4.5 mm固着氷、風量65%喪失、圧縮機負荷過大）" },
      active_hot_gas_defrost_biofilm: { name: "ホットガス除霜稼働中・スライム汚染ドレンパン（14°C再加熱フェーズ）" }
    }
  }
};

const JS_STATUS_I18N: Record<SupportedLanguage, Record<string, string>> = {
  en: {
    inUnit: "in",
    minUnit: "min",
    gramsUnit: "g / batch",
    cereusLow: "LOW / NEGLIGIBLE",
    cereusElevated: "ELEVATED / MONITOR",
    cereusCritical: "CRITICAL TOXIN HAZARD",
    aerosolLow: "LOW",
    aerosolModerate: "MODERATE",
    aerosolHigh: "HIGH HAZARD",
    statusCompliant: "COMPLIANT: 90-MIN PULL-DOWN OK",
    statusWarning: "WARNING: 90-MIN TARGET BREACHED",
    statusCritical: "CRITICAL HACCP VIOLATION: SPORE OUTGROWTH",
    pulldownSubCompliant: "Meets UK ECFA & FDA Gold Standard",
    pulldownSubWarningPrefix: "Exceeds 90 min target by +",
    pulldownSubCriticalPrefix: "Severe pull-down failure (",
    dangerSubHeadroomPre: "Within 2-hr CCP limit (",
    dangerSubHeadroomPost: "m headroom)",
    dangerSubWarning: "Meets US FDA 2-hr limit, but UK non-compliant",
    dangerSubCriticalPre: "Breaches 2-hr 57°C→21°C CCP by +",
    dangerSubCriticalPost: "m!",
    riskHighPre: "Excessive conductive path length and thermal mass trap sensible heat in the core of ",
    riskHighMid: ". Food dwells in the 54°C–15°C zone for ",
    riskHighPost: " minutes, triggering rapid Clostridium perfringens spore reactivation (log₁₀ outgrowth: +",
    mechHighPre: "Food layer thickness (",
    mechHighMid1: " mm) produces a high Biot number (Bi = ",
    mechHighMid2: " > 0.1). Internal conductive thermal resistance (R_cond = ",
    mechHighPost: " K/W) dominates over surface convection, rendering high air velocity ineffective at the pan geometric center.",
    mitigHigh: "Immediately divide food into shallow 25–50 mm pans. Ensure evaporator fins are defrosted and sanitized. Do not seal tightly with foil until core temperature drops below 21°C to preserve latent evaporative cooling flux.",
    riskAerosolPre: "Elevated risk of Listeria monocytogenes and psychrotrophic mold bio-aerosol cross-contamination. Stagnant moisture and organic residues in the evaporator drain pan are sheared by ",
    riskAerosolPost: " m/s air currents into droplet nuclei.",
    mechAerosol: "High-velocity air circulation entrains fine aerosol droplets from wet defrost coils. Uncovered food trays act as passive deposition surfaces for viable microbial cells.",
    mitigAerosol: "Install perforated stainless steel blast chiller lids. Execute automated hot water flush of drain pan and apply dual-quaternary ammonium or peracetic acid foam sanitation to evaporator coil fins.",
    riskOptPre: "Optimal thermodynamic pull-down rate. Food core successfully crosses the 57°C to 21°C microbiological danger zone in ",
    riskOptPost: " minutes, holding bacterial spore proliferation to negligible levels.",
    mechOptPre: "Airflow velocity (",
    mechOptPost: " m/s) strips the boundary layer while shallow depth maintains low conductive resistance. Latent evaporative heat removal efficiently supplements sensible convective cooling.",
    mitigOpt: "Maintain current standard operating procedure (SOP). Log calibrated 3-point core needle temperature probes on automated HACCP compliance records.",
    repTitle: "ISITKITCHENSAFE BLAST CHILLER THERMODYNAMIC & SPORE AUDIT REPORT",
    repGenerated: "Generated",
    repStd: "Compliance Standard: FDA Food Code 2022 § 3-501.14 & UK ECFA 90-Min Rule",
    repParams: "ENGINEERING PARAMETERS:",
    repArch: "Chiller Architecture",
    repMatrix: "Food Matrix",
    repPan: "Pan Depth & Covering",
    repLayerDepth: "Layer depth",
    repFrost: "Evaporator Coil Status",
    repVel: "Air Velocity across Pan",
    repInitTemp: "Initial Core Food Temp",
    repAirTemp: "Air Chamber Setpoint",
    repTelemetry: "DIAGNOSTIC TELEMETRY:",
    repPulldown: "70°C → 3°C Pull-Down Time",
    repDanger: "57°C → 21°C Critical Zone Time",
    repClostridium: "Clostridium perfringens Proliferation",
    repCereus: "Bacillus cereus Emetic Toxin Risk",
    repFrostLoad: "Moisture Loss & Frost Load",
    repAerosol: "Evaporator Bio-Aerosol Risk",
    repStatus: "Status & Verdict",
    repRiskEval: "RISK EVALUATION:",
    repMechanisms: "MECHANISMS:",
    repMitigations: "RECOMMENDED SANITARY MITIGATIONS:"
  },
  es: {
    inUnit: "pulg",
    minUnit: "min",
    gramsUnit: "g / lote",
    cereusLow: "BAJO / DESPRECIABLE",
    cereusElevated: "ELEVADO / VIGILAR",
    cereusCritical: "PELIGRO CRÍTICO DE TOXINA",
    aerosolLow: "BAJO",
    aerosolModerate: "MODERADO",
    aerosolHigh: "PELIGRO ALTO",
    statusCompliant: "CONFORME: ABATIMIENTO ≤ 90 MIN OK",
    statusWarning: "ADVERTENCIA: INCUMPLE META DE 90 MIN",
    statusCritical: "VIOLACIÓN CRÍTICA APPCC: PROLIFERACIÓN DE ESPORAS",
    pulldownSubCompliant: "Cumple estándar oro UK ECFA y FDA",
    pulldownSubWarningPrefix: "Excede meta de 90 min por +",
    pulldownSubCriticalPrefix: "Fallo severo de abatimiento (",
    dangerSubHeadroomPre: "Dentro del límite PCC 2 h (margen ",
    dangerSubHeadroomPost: " min)",
    dangerSubWarning: "Cumple límite FDA 2 h, pero incumple norma UK 90 min",
    dangerSubCriticalPre: "Supera límite PCC 2 h (57°C→21°C) por +",
    dangerSubCriticalPost: " min!",
    riskHighPre: "La longitud conductiva excesiva y masa térmica atrapan calor sensible en el núcleo de ",
    riskHighMid: ". El alimento permanece entre 54°C y 15°C durante ",
    riskHighPost: " minutos, disparando la reactivación de esporas de Clostridium perfringens (crecimiento log₁₀: +",
    mechHighPre: "El espesor de capa (",
    mechHighMid1: " mm) produce un número de Biot elevado (Bi = ",
    mechHighMid2: " > 0,1). La resistencia conductiva interna (R_cond = ",
    mechHighPost: " K/W) domina sobre la convección superficial, volviendo ineficaz el flujo de aire en el centro de la bandeja.",
    mitigHigh: "Divida de inmediato el alimento en bandejas poco profundas de 25–50 mm. Desescarche y desinfecte el evaporador. No selle con aluminio hasta que el núcleo baje de 21°C para preservar el enfriamiento evaporativo.",
    riskAerosolPre: "Riesgo elevado de contaminación cruzada por bioaerosoles de Listeria monocytogenes y mohos psicrotróficos. La humedad estancada en la bandeja de drenaje es cizallada por corrientes de aire de ",
    riskAerosolPost: " m/s en núcleos de gotículas.",
    mechAerosol: "La circulación de aire a alta velocidad arrastra finas gotículas desde las bobinas húmedas de desescarche. Las bandejas destapadas actúan como superficies de depósito para células viables.",
    mitigAerosol: "Coloque tapas perforadas de acero inoxidable para abatidor. Ejecute lavado con agua caliente del drenaje y desinfección con espuma de amonio cuaternario o ácido peracético en el evaporador.",
    riskOptPre: "Tasa termodinámica óptima de abatimiento. El núcleo cruza la zona peligrosa de 57°C a 21°C en ",
    riskOptPost: " minutos, manteniendo la proliferación de esporas en niveles despreciables.",
    mechOptPre: "La velocidad del aire (",
    mechOptPost: " m/s) rompe la capa límite mientras la poca profundidad mantiene baja la resistencia conductiva. La evaporación latente complementa eficazmente la convección.",
    mitigOpt: "Mantenga el procedimiento operativo estándar (POE). Registre sondas multipunto calibradas en los controles digitales APPCC.",
    repTitle: "INFORME TÉCNICO DE AUDITORÍA TERMODINÁMICA Y ESPORAS EN ABATIDOR - ISITKITCHENSAFE",
    repGenerated: "Fecha",
    repStd: "Normativa de Cumplimiento: FDA Food Code 2022 § 3-501.14 y Regla UK ECFA 90 Min",
    repParams: "PARÁMETROS DE INGENIERÍA:",
    repArch: "Arquitectura del Abatidor",
    repMatrix: "Matriz Alimentaria",
    repPan: "Bandeja y Cobertura",
    repLayerDepth: "Espesor de capa",
    repFrost: "Estado de Bobina Evaporadora",
    repVel: "Velocidad de Aire en Bandeja",
    repInitTemp: "Temp. Inicial en Núcleo",
    repAirTemp: "Consigna Aire en Cámara",
    repTelemetry: "TELEMETRÍA DIAGNÓSTICA:",
    repPulldown: "Tiempo de Abatimiento (70°C → 3°C)",
    repDanger: "Tiempo en Zona Crítica (57°C → 21°C)",
    repClostridium: "Proliferación Clostridium perfringens",
    repCereus: "Riesgo Toxina Emética Bacillus cereus",
    repFrostLoad: "Pérdida de Humedad y Escarcha",
    repAerosol: "Riesgo Bioaerosoles Evaporador",
    repStatus: "Estado y Veredicto",
    repRiskEval: "EVALUACIÓN DE RIESGO:",
    repMechanisms: "MECANISMOS:",
    repMitigations: "MITIGACIONES SANITARIAS RECOMENDADAS:"
  },
  pt: {
    inUnit: "pol",
    minUnit: "min",
    gramsUnit: "g / lote",
    cereusLow: "BAIXO / DESPREZÍVEL",
    cereusElevated: "ELEVADO / MONITORAR",
    cereusCritical: "PERIGO CRÍTICO DE TOXINA",
    aerosolLow: "BAIXO",
    aerosolModerate: "MODERADO",
    aerosolHigh: "PERIGO ALTO",
    statusCompliant: "CONFORME: RESFRIAMENTO ≤ 90 MIN OK",
    statusWarning: "ALERTA: META DE 90 MIN ULTRAPASSADA",
    statusCritical: "VIOLAÇÃO CRÍTICA APPCC: PROLIFERAÇÃO DE ESPOROS",
    pulldownSubCompliant: "Atende padrão ouro UK ECFA e FDA",
    pulldownSubWarningPrefix: "Excede meta de 90 min em +",
    pulldownSubCriticalPrefix: "Falha severa de resfriamento (",
    dangerSubHeadroomPre: "Dentro do limite PCC 2 h (folga ",
    dangerSubHeadroomPost: " min)",
    dangerSubWarning: "Atende limite FDA 2 h, mas descumpre regra UK 90 min",
    dangerSubCriticalPre: "Viola limite PCC 2 h (57°C→21°C) em +",
    dangerSubCriticalPost: " min!",
    riskHighPre: "O percurso condutivo excessivo e a massa térmica retêm calor sensível no núcleo de ",
    riskHighMid: ". O alimento permanece entre 54°C e 15°C por ",
    riskHighPost: " minutos, disparando a reativação de esporos de Clostridium perfringens (crescimento log₁₀: +",
    mechHighPre: "A espessura da camada (",
    mechHighMid1: " mm) gera número de Biot elevado (Bi = ",
    mechHighMid2: " > 0,1). A resistência térmica condutiva interna (R_cond = ",
    mechHighPost: " K/W) domina a convecção superficial, tornando alta velocidade do ar ineficaz no centro da cuba.",
    mitigHigh: "Divida imediatamente o alimento em cubas rasas de 25–50 mm. Execute degelo e sanitização da serpentina evaporadora. Não vede com alumínio até o centro atingir menos de 21°C para manter o resfriamento evaporativo.",
    riskAerosolPre: "Risco elevado de contaminação cruzada por bioaerossóis de Listeria monocytogenes e fungos psicrótrofos. A umidade estagnada na calha de dreno é cisalhada por correntes de ar de ",
    riskAerosolPost: " m/s em gotículas aerossolizadas.",
    mechAerosol: "A circulação de ar em alta velocidade arrasta gotículas finas das serpentinas úmidas de degelo. Cubas destampadas atuam como superfícies de deposição para células microbianas viáveis.",
    mitigAerosol: "Instale tampas perfuradas em aço inox para ultracongelador. Execute lavagem diária com água quente na calha de dreno e aplique sanitizante espumante de amônio quaternário ou ácido peracético nas aletas.",
    riskOptPre: "Taxa termodinâmica ideal de resfriamento. O centro atravessa a zona de perigo microbiológico de 57°C a 21°C em ",
    riskOptPost: " minutos, mantendo a proliferação de esporos em níveis desprezíveis.",
    mechOptPre: "A velocidade do ar (",
    mechOptPost: " m/s) rompe a camada limite enquanto a profundidade rasa mantém baixa resistência condutiva. A evaporação latente complementa com eficiência a convecção sensível.",
    mitigOpt: "Mantenha o procedimento operacional padrão (POP). Registre sondas multiponto calibradas nos controles digitais APPCC.",
    repTitle: "RELATÓRIO DE AUDITORIA TERMODINÂMICA E ESPOROS EM ULTRACONGELADOR - ISITKITCHENSAFE",
    repGenerated: "Gerado em",
    repStd: "Norma de Conformidade: FDA Food Code 2022 § 3-501.14 e Regra UK ECFA 90 Min",
    repParams: "PARÂMETROS DE ENGENHARIA:",
    repArch: "Arquitetura do Ultracongelador",
    repMatrix: "Matriz Alimentar",
    repPan: "Profundidade e Cobertura da Cuba",
    repLayerDepth: "Espessura da camada",
    repFrost: "Estado da Serpentina Evaporadora",
    repVel: "Velocidade do Ar sobre a Cuba",
    repInitTemp: "Temp. Inicial no Núcleo",
    repAirTemp: "Setpoint de Ar na Câmara",
    repTelemetry: "TELEMETRIA DIAGNÓSTICA:",
    repPulldown: "Tempo de Resfriamento (70°C → 3°C)",
    repDanger: "Tempo na Zona Crítica (57°C → 21°C)",
    repClostridium: "Proliferação Clostridium perfringens",
    repCereus: "Risco Toxina Emética Bacillus cereus",
    repFrostLoad: "Perda de Umidade e Acúmulo de Gelo",
    repAerosol: "Risco de Bioaerossol do Evaporador",
    repStatus: "Status e Veredicto",
    repRiskEval: "AVALIAÇÃO DE RISCO:",
    repMechanisms: "MECANISMOS:",
    repMitigations: "MITIGAÇÕES SANITÁRIAS RECOMENDADAS:"
  },
  'zh-cn': {
    inUnit: "英寸",
    minUnit: "分钟",
    gramsUnit: "克 / 批次",
    cereusLow: "低 / 可忽略",
    cereusElevated: "风险升高 / 需监控",
    cereusCritical: "致命催吐毒素高危",
    aerosolLow: "低风险",
    aerosolModerate: "中度风险",
    aerosolHigh: "高危污染",
    statusCompliant: "合规：90分钟急冷达标",
    statusWarning: "警示：已突破90分钟急冷目标",
    statusCritical: "严重HACCP违规：致病芽孢暴发风险",
    pulldownSubCompliant: "符合英国ECFA与美国FDA黄金标准",
    pulldownSubWarningPrefix: "超出90分钟标准 +",
    pulldownSubCriticalPrefix: "急冷严重失效（耗时 ",
    dangerSubHeadroomPre: "满足2小时CCP限值（余量 ",
    dangerSubHeadroomPost: " 分钟）",
    dangerSubWarning: "勉强符合FDA 2小时下限，但违反英国90分钟规范",
    dangerSubCriticalPre: "严重超出2小时（57°C→21°C）关键红线 +",
    dangerSubCriticalPost: " 分钟！",
    riskHighPre: "过长的热传导路径与热容将显热锁死在食材中心：",
    riskHighMid: "。食物在 54°C–15°C 危险温区滞留长达 ",
    riskHighPost: " 分钟，诱发产气荚膜梭菌芽孢快速复活繁殖（对数增殖：+",
    mechHighPre: "食物装载厚度（",
    mechHighMid1: " 毫米）导致毕奥数过高（Bi = ",
    mechHighMid2: " > 0.1）。内部导热阻抗（R_cond = ",
    mechHighPost: " K/W）远大于表面对流换热，使外部强风无法有效冷却餐盘几何中心。",
    mitigHigh: "立即分盘至 25–50 毫米浅盘。彻底化霜并清洗消毒蒸发器翅片。核心温度未降至 21°C 以下前切勿紧封铝箔，以保留水分潜热蒸发散热。",
    riskAerosolPre: "单增李斯特菌与嗜冷霉菌生物气溶胶交叉污染风险剧增。蒸发器接水盘滞留污水被 ",
    riskAerosolPost: " m/s 高速强风剪切雾化为可吸入微米级带菌液滴。",
    mechAerosol: "高速冷风循环卷吸潮湿除霜盘管表面的含菌液滴，未加盖的敞口餐盘沦为活菌沉降表面。",
    mitigAerosol: "立即加装微孔不锈钢急冻专用盖。执行接水盘热冲洗并使用双链季铵盐或过氧乙酸泡沫彻底消毒蒸发器翅片。",
    riskOptPre: "热力学急冷降温速率最佳。食物中心在 ",
    riskOptPost: " 分钟内迅速穿越 57°C 至 21°C 微生物危险温区，细菌芽孢增殖控制在可忽略水平。",
    mechOptPre: "循环风速（",
    mechOptPost: " m/s）有效冲刷表面滞留边界层，浅层分装保持低导热阻抗，潜热蒸发辅助对流冷却协同增效。",
    mitigOpt: "维持当前标准作业规程（SOP），并使用校准的三点针式中心温度计持续记录HACCP合规日志。",
    repTitle: "ISITKITCHENSAFE 商用急冻柜热力学与病原芽孢安全审计报告",
    repGenerated: "生成时间",
    repStd: "合规审计标准：FDA Food Code 2022 § 3-501.14 与英国ECFA 90分钟急冷规程",
    repParams: "工程与热工参数：",
    repArch: "急冻柜工程机型",
    repMatrix: "食品物理介质",
    repPan: "餐盘规格与加盖方式",
    repLayerDepth: "装载厚度",
    repFrost: "蒸发器盘管状态",
    repVel: "表面循环风速",
    repInitTemp: "入柜初始中心温度",
    repAirTemp: "冷室空气设定温度",
    repTelemetry: "安全诊断遥测结果：",
    repPulldown: "70°C → 3°C 急冷总耗时",
    repDanger: "57°C → 21°C 危险区滞留时长",
    repClostridium: "产气荚膜梭菌增殖评估",
    repCereus: "蜡样芽孢杆菌催吐毒素风险",
    repFrostLoad: "潜热失水与盘管结霜量",
    repAerosol: "蒸发器生物气溶胶扩散评级",
    repStatus: "综合合规判定",
    repRiskEval: "安全风险评估：",
    repMechanisms: "热物理与微生物机制：",
    repMitigations: "建议卫生与工程整改措施："
  },
  ja: {
    inUnit: "インチ",
    minUnit: "分",
    gramsUnit: "g / バッチ",
    cereusLow: "低リスク / 無視可能",
    cereusElevated: "リスク上昇 / 要監視",
    cereusCritical: "致命的セレウリド毒素危険",
    aerosolLow: "低リスク",
    aerosolModerate: "中リスク",
    aerosolHigh: "高リスク危険",
    statusCompliant: "適合：90分急冷プルダウン達成",
    statusWarning: "警告：90分目標時間超過",
    statusCritical: "重大HACCP違反：病原芽胞増殖ハザード",
    pulldownSubCompliant: "英国ECFAおよびFDAゴールドスタンダード適合",
    pulldownSubWarningPrefix: "90分目標を +",
    pulldownSubCriticalPrefix: "重大な急冷不全（所要 ",
    dangerSubHeadroomPre: "FDA 2時間CCP基準内（余裕 ",
    dangerSubHeadroomPost: "分）",
    dangerSubWarning: "米国FDA 2時間基準には適合、英国90分基準は不適合",
    dangerSubCriticalPre: "57°C→21°C 2時間CCP基準を +",
    dangerSubCriticalPost: "分超過！",
    riskHighPre: "過大な熱伝導距離と熱容量が食品中心部に顕熱を閉じ込めています：",
    riskHighMid: "。54°C〜15°C危険温度帯での滞留時間が ",
    riskHighPost: " 分に達し、ウェルシュ菌芽胞の急速な再活性化・増殖を引き起こしています（対数増殖：+",
    mechHighPre: "盛り付け層厚（",
    mechHighMid1: " mm）によりビオ数（Bi = ",
    mechHighMid2: " > 0.1）が過大となっています。内部伝導熱抵抗（R_cond = ",
    mechHighPost: " K/W）が表面対流を支配し、強風でも中心部が冷却されません。",
    mitigHigh: "直ちに25〜50 mmの浅型パンへ小分けしてください。蒸発器フィンの除霜・殺菌を徹底し、気化潜熱冷却を維持するため芯温が21°Cを下回るまでホイル密閉を厳禁としてください。",
    riskAerosolPre: "リステリア菌および好冷性カビのバイオエアロゾル交差汚染リスクが急増しています。ドレンパンの滞留水が ",
    riskAerosolPost: " m/sの強風によって微細飛沫核へと剪断・飛散しています。",
    mechAerosol: "高速冷気流が湿潤な除霜コイル表面の微生物飛沫を巻き込み、無蓋トレイ上へ生菌を直接沈着させます。",
    mitigAerosol: "穴あきステンレスチラー蓋を装着してください。ドレンパンの温水フラッシュ洗浄および第四級アンモニウム塩または過酢酸フォームによるエバポレーター除菌を実施してください。",
    riskOptPre: "最適な熱力学的プルダウン速度です。食品中心部は ",
    riskOptPost: " 分で57°C〜21°C危険温度帯を安全に通過し、芽胞増殖を無視可能な水準に抑制しています。",
    mechOptPre: "循環風速（",
    mechOptPost: " m/s）が境界層を剥離し、浅型充填が低い伝導熱抵抗を維持しています。気化潜熱放出が対流冷却を効果的に補完しています。",
    mitigOpt: "現行の標準作業手順（SOP）を維持し、校正済み3点式ニードル芯温プローブでHACCP記録を継続してください。",
    repTitle: "ISITKITCHENSAFE 業務用ブラストチラー熱力学＆病原芽胞安全性監査レポート",
    repGenerated: "作成日時",
    repStd: "適合監査規格：FDA Food Code 2022 § 3-501.14 ＆ 英国ECFA 90分急冷基準",
    repParams: "エンジニアリング設定条件：",
    repArch: "チラー構造モデル",
    repMatrix: "食品マトリックス",
    repPan: "ホテルパン仕様・被覆",
    repLayerDepth: "充填層厚",
    repFrost: "蒸発器コイル状態",
    repVel: "パン表面通過風速",
    repInitTemp: "初期食品芯温",
    repAirTemp: "庫内循環冷風設定",
    repTelemetry: "安全診断テレメトリー：",
    repPulldown: "70°C → 3°C 急冷所要時間",
    repDanger: "57°C → 21°C 危険帯滞留時間",
    repClostridium: "ウェルシュ菌増殖評価",
    repCereus: "セレウス菌嘔吐毒リスク",
    repFrostLoad: "水分蒸発＆コイル着霜負荷",
    repAerosol: "蒸発器バイオエアロゾルリスク",
    repStatus: "総合適合判定",
    repRiskEval: "リスク総合評価：",
    repMechanisms: "熱物理・微生物学的メカニズム：",
    repMitigations: "推奨衛生・工学改善対策："
  }
};
`;

const LOCALIZED_SETUP_CODE = `
const itemI18n = ITEM_I18N[lang] || ITEM_I18N.en;
const jsI18n = JS_STATUS_I18N[lang] || JS_STATUS_I18N.en;

const localizedArchitectures = blastChillerData.blastChillerArchitectures.map((a) => ({
  ...a,
  rawBaselineAerosolRisk: a.baselineAerosolRisk,
  name: itemI18n.blastChillerArchitectures[a.id]?.name || a.name,
  defrostType: itemI18n.blastChillerArchitectures[a.id]?.defrostType || a.defrostType,
  baselineAerosolRisk: itemI18n.blastChillerArchitectures[a.id]?.baselineAerosolRisk || a.baselineAerosolRisk
}));

const localizedMatrices = blastChillerData.foodMatrixProfiles.map((m) => ({
  ...m,
  name: itemI18n.foodMatrixProfiles[m.id]?.name || m.name
}));

const localizedPans = blastChillerData.panDepthAndCoveringOptions.map((p) => ({
  ...p,
  name: itemI18n.panDepthAndCoveringOptions[p.id]?.name || p.name
}));

const localizedFrostStates = blastChillerData.evaporatorFrostAndDefrostStates.map((f) => ({
  ...f,
  name: itemI18n.evaporatorFrostAndDefrostStates[f.id]?.name || f.name
}));

const localizedData = {
  ...blastChillerData,
  blastChillerArchitectures: localizedArchitectures,
  foodMatrixProfiles: localizedMatrices,
  panDepthAndCoveringOptions: localizedPans,
  evaporatorFrostAndDefrostStates: localizedFrostStates
};

const localePrefix = lang === 'en' ? '' : \`/\${lang}\`;
const toolUrl = \`https://isitkitchensafe.com\${localePrefix}/tools/commercial-blast-chiller-spore-modeler/\`;
`;

if (!src.includes('const ITEM_I18N')) {
  src = src.replace(
    /const d = DICTIONARY\[lang\] \|\| DICTIONARY\.en;\r?\nconst architectures = blastChillerData\.blastChillerArchitectures;\r?\nconst foodMatrices = blastChillerData\.foodMatrixProfiles;\r?\nconst panOptions = blastChillerData\.panDepthAndCoveringOptions;\r?\nconst frostStates = blastChillerData\.evaporatorFrostAndDefrostStates;/,
    `${ITEM_I18N_CODE}\n${LOCALIZED_SETUP_CODE}\nconst d = DICTIONARY[lang] || DICTIONARY.en;\nconst architectures = localizedArchitectures;\nconst foodMatrices = localizedMatrices;\nconst panOptions = localizedPans;\nconst frostStates = localizedFrostStates;`
  );
}

// 3. Replace hardcoded UI template text with dict fields + rawBaselineAerosolRisk for badge coloring
src = src.replace(
  '<h4 class="text-sm font-bold uppercase tracking-wider text-ink">Fine-Tuning Operational Variables</h4>',
  '<h4 class="text-sm font-bold uppercase tracking-wider text-ink">{d.slidersTitle}</h4>'
);
src = src.replace(
  '<p class="text-xs text-muted">Adjust physical velocities, thermal setpoints, and layer depths</p>',
  '<p class="text-xs text-muted">{d.slidersSub}</p>'
);
src = src.replace(
  /COMPLIANT: 90-MIN PULL-DOWN OK/,
  '{d.defaultStatusPill}'
);
src = src.replace(
  /Target: ≤ 90 min \(UK\/ECFA\)/,
  '{d.defaultPulldownSub}'
);
src = src.replace(
  /FDA CCP Limit: ≤ 120 min/,
  '{d.defaultDangerSub}'
);
src = src.replace(
  /Safe limit: &lt; 1\.0 log₁₀/,
  '{d.defaultClostridiumSub}'
);
src = src.replace(
  /<div class="text-xl font-black font-mono text-ink" id="out-cereus">LOW \/ NEGLIGIBLE<\/div>/,
  '<div class="text-xl font-black font-mono text-ink" id="out-cereus">{d.defaultCereusVal}</div>'
);
src = src.replace(
  /Cereulide emetic toxin kinetics/,
  '{d.defaultCereusSub}'
);
src = src.replace(
  /<div class="text-2xl font-black font-mono text-ink" id="out-frost">145 g \/ batch<\/div>/,
  '<div class="text-2xl font-black font-mono text-ink" id="out-frost">{d.defaultFrostVal}</div>'
);
src = src.replace(
  /Latent vapor condensation on fins/,
  '{d.defaultFrostSub}'
);
src = src.replace(
  /<div class="text-xl font-black font-mono text-emerald-600 dark:text-emerald-400" id="out-aerosol">LOW \(18 \/ 100\)<\/div>/,
  '<div class="text-xl font-black font-mono text-emerald-600 dark:text-emerald-400" id="out-aerosol">{d.defaultAerosolVal}</div>'
);
src = src.replace(
  /Listeria monocytogenes fan dispersal/,
  '{d.defaultAerosolSub}'
);
src = src.replace(
  /Standard operational mode with controlled convective pull-down\. Minimal risk of Clostridium perfringens or Bacillus cereus germination\./,
  '{d.defaultPrimaryRisk}'
);
src = src.replace(
  /High-velocity laminar flow \(4\.5 m\/s\) strips the stagnant boundary layer, maintaining an elevated convective heat transfer coefficient\. Shallow 50 mm geometry keeps the internal Biot number low, allowing rapid heat flux from core to surface\./,
  '{d.defaultMechanisms}'
);
src = src.replace(
  /Maintain 50 mm perforated stainless covers during blast chill cycles\. Schedule daily warm water drain flush and enzymatic coil sanitization to prevent psychrotrophic Listeria colonization\./,
  '{d.defaultMitigations}'
);
src = src.replace(
  /arch\.baselineAerosolRisk\.includes\('LOW'\) \? 'bg-emerald-500\/10 text-emerald-600' :\r?\n\s*arch\.baselineAerosolRisk\.includes\('MODERATE'\) \? 'bg-amber-500\/10 text-amber-600' :/g,
  "(arch.rawBaselineAerosolRisk || arch.baselineAerosolRisk).includes('LOW') ? 'bg-emerald-500/10 text-emerald-600' :\n                  (arch.rawBaselineAerosolRisk || arch.baselineAerosolRisk).includes('MODERATE') ? 'bg-amber-500/10 text-amber-600' :"
);

// 4. Add Related Cold-Chain & Cooling Safety Tools cross-links strip before root closing </div>
const CROSS_LINKS_STRIP = `
  <!-- Related Kitchen Safety Tools Strip -->
  <div class="mt-10 border-t border-hairline pt-6">
    <p class="text-xs font-bold uppercase tracking-wider text-muted mb-3">
      {lang === 'es' ? 'Herramientas de Seguridad de Refrigeración y Abatimiento Relacionadas' :
       lang === 'pt' ? 'Ferramentas Relacionadas de Segurança de Refrigeração e Resfriamento' :
       lang === 'zh-cn' ? '相关商用制冷、急冷与微生物安全工具' :
       lang === 'ja' ? '関連する冷凍・急速冷却・衛生エンジニアリングツール' :
       'Related Cold-Chain & Rapid Cooling Safety Tools'}
    </p>
    <div class="flex flex-wrap gap-2.5">
      <a href={\`\${localePrefix}/tools/commercial-soft-serve-listeria-modeler/\`} class="text-xs font-medium px-3.5 py-2 rounded-xl bg-surface-soft hover:bg-surface-strong border border-hairline text-ink transition-colors flex items-center gap-1.5">
        <span>🍦</span> {lang === 'es' ? 'Persistencia de Listeria en Helado Suave' : lang === 'pt' ? 'Persistência de Listeria em Sorvete Soft' : lang === 'zh-cn' ? '商用软冰淇淋机李斯特菌模型' : lang === 'ja' ? 'ソフトクリーム機リステリアモデラー' : 'Commercial Soft-Serve Listeria Modeler'} &rarr;
      </a>
      <a href={\`\${localePrefix}/tools/commercial-ice-machine-biofilm-modeler/\`} class="text-xs font-medium px-3.5 py-2 rounded-xl bg-surface-soft hover:bg-surface-strong border border-hairline text-ink transition-colors flex items-center gap-1.5">
        <span>🧊</span> {lang === 'es' ? 'Biopelículas en Máquinas de Hielo' : lang === 'pt' ? 'Biofilmes em Máquinas de Gelo' : lang === 'zh-cn' ? '商用制冰机生物膜模型' : lang === 'ja' ? '製氷機バイオフィルムモデラー' : 'Commercial Ice Machine Biofilm Modeler'} &rarr;
      </a>
      <a href={\`\${localePrefix}/tools/refrigerator-cross-contamination-modeler/\`} class="text-xs font-medium px-3.5 py-2 rounded-xl bg-surface-soft hover:bg-surface-strong border border-hairline text-ink transition-colors flex items-center gap-1.5">
        <span>🥩</span> {lang === 'es' ? 'Contaminación Cruzada en Frigorífico' : lang === 'pt' ? 'Contaminação Cruzada na Geladeira' : lang === 'zh-cn' ? '冰箱交叉污染风险模型' : lang === 'ja' ? '冷蔵庫交差汚染リスクモデラー' : 'Refrigerator Cross-Contamination Modeler'} &rarr;
      </a>
      <a href={\`\${localePrefix}/tools/refrigerator-defrost-safety-modeler/\`} class="text-xs font-medium px-3.5 py-2 rounded-xl bg-surface-soft hover:bg-surface-strong border border-hairline text-ink transition-colors flex items-center gap-1.5">
        <span>❄️</span> {lang === 'es' ? 'Fallo de Desescarche en Frigorífico' : lang === 'pt' ? 'Falha de Degelo na Geladeira' : lang === 'zh-cn' ? '冰箱除霜失效与致病菌模型' : lang === 'ja' ? '冷蔵庫デフロスト安全モデラー' : 'Refrigerator Defrost Safety Modeler'} &rarr;
      </a>
      <a href={\`\${localePrefix}/tools/freezer-burn-sublimation-modeler/\`} class="text-xs font-medium px-3.5 py-2 rounded-xl bg-surface-soft hover:bg-surface-strong border border-hairline text-ink transition-colors flex items-center gap-1.5">
        <span>🧊</span> {lang === 'es' ? 'Sublimación y Quemadura por Congelación' : lang === 'pt' ? 'Sublimação e Queimadura por Congelamento' : lang === 'zh-cn' ? '冷冻灼伤与冰晶升华模型' : lang === 'ja' ? '冷凍焼け・氷結晶昇華モデラー' : 'Freezer Burn Sublimation Modeler'} &rarr;
      </a>
    </div>
  </div>
`;

const scriptAnchorRegex = /<\/div>\s*<script is:inline define:vars=\{\{[\s\S]*?\}\}>[\s\S]*<\/script>/;

const NEW_SCRIPT = `
<script is:inline define:vars={{ architectures, foodMatrices, panOptions, frostStates, jsI18n, toolUrl }}>
  (function() {
    const el = (id) => document.getElementById(id);

    const chillerSelect = el('chiller-select');
    const matrixSelect = el('matrix-select');
    const panSelect = el('pan-select');
    const frostSelect = el('frost-select');

    const velocitySlider = el('velocity-slider');
    const tempSlider = el('temp-slider');
    const airTempSlider = el('air-temp-slider');
    const depthSlider = el('depth-slider');

    const velocityVal = el('velocity-val');
    const tempVal = el('temp-val');
    const airTempVal = el('air-temp-val');
    const depthVal = el('depth-val');

    const outPulldown = el('out-pulldown');
    const outPulldownSub = el('out-pulldown-sub');
    const outDangerZone = el('out-danger-zone');
    const outDangerSub = el('out-danger-sub');
    const outClostridium = el('out-clostridium');
    const outCereus = el('out-cereus');
    const outFrost = el('out-frost');
    const outAerosol = el('out-aerosol');
    const statusPill = el('status-pill');

    const outPrimaryRisk = el('out-primary-risk');
    const outMechanisms = el('out-mechanisms');
    const outMitigations = el('out-mitigations');

    const copyBtn = el('copy-report-btn');
    const copiedToast = el('copied-toast');

    function calculate() {
      const arch = architectures.find(a => a.id === chillerSelect.value) || architectures[1];
      const mat = foodMatrices.find(m => m.id === matrixSelect.value) || foodMatrices[0];
      const pan = panOptions.find(p => p.id === panSelect.value) || panOptions[1];
      const frost = frostStates.find(f => f.id === frostSelect.value) || frostStates[1];

      const velocity = parseFloat(velocitySlider.value);
      const initTemp = parseFloat(tempSlider.value);
      const airTemp = parseFloat(airTempSlider.value);
      const depth = parseFloat(depthSlider.value);

      const fpm = Math.round(velocity * 196.85);
      velocityVal.textContent = \`\${velocity.toFixed(1)} m/s (\${fpm} FPM)\`;
      const initTempF = ((initTemp * 9/5) + 32).toFixed(1);
      tempVal.textContent = \`\${initTemp.toFixed(1)}°C (\${initTempF}°F)\`;
      const airTempF = ((airTemp * 9/5) + 32).toFixed(1);
      airTempVal.textContent = \`\${airTemp.toFixed(1)}°C (\${airTempF}°F)\`;
      const depthIn = (depth / 25.4).toFixed(1);
      depthVal.textContent = \`\${Math.round(depth)} mm (\${depthIn} \${jsI18n.inUnit})\`;

      const h_coeff = 12.0 + (16.5 * Math.pow(velocity, 0.78));
      const airflowFactor = (100 - frost.airflowReductionPercent) / 100;
      const effectiveH = h_coeff * airflowFactor * (pan.evaporativeCoolingFactor || 1.0);

      const L_half = (depth / 1000) / 2;
      const R_cond = L_half / mat.thermalConductivityWmk;
      const R_conv = 1 / Math.max(5, effectiveH);
      const R_total = R_cond + R_conv;
      const Bi = effectiveH * L_half / mat.thermalConductivityWmk;

      const heatCapacity = (mat.densityKgM3 * mat.specificHeatJkgK * (depth / 1000));
      let pullDownMinutes = (heatCapacity * R_total * Math.log((initTemp - airTemp) / (3.0 - airTemp)) / 60) * 1.35;
      pullDownMinutes *= pan.coolingTimeMultiplier;
      pullDownMinutes = Math.max(22, pullDownMinutes);

      const dangerZoneFraction = Math.log((57.2 - airTemp) / (21.1 - airTemp)) / Math.log((initTemp - airTemp) / (3.0 - airTemp));
      const dangerMinutes = Math.max(12, pullDownMinutes * Math.max(0.28, Math.min(0.65, dangerZoneFraction)));

      const clostridiumDwellMin = dangerMinutes * 0.75;
      const clostridiumGenerations = (clostridiumDwellMin / 14.5) * mat.clostridiumRiskFactor;
      const clostridiumLogGrowth = Math.max(0.05, (clostridiumGenerations * Math.log10(2)));

      let cereusVerdict = jsI18n.cereusLow;
      if (mat.id === 'cooked_bulk_starch_rice_potatoes' && dangerMinutes > 85) {
        cereusVerdict = jsI18n.cereusCritical;
      } else if (dangerMinutes > 65 || mat.bacillusRiskFactor > 1.8) {
        cereusVerdict = jsI18n.cereusElevated;
      }

      const baseFrost = pan.frostLoadGramsPerHour * (pullDownMinutes / 60);
      const frostGrams = Math.round(baseFrost * (mat.latentMoistureLossRatePercent / 3.5));

      let aerosolScore = 15;
      if (frost.id === 'active_hot_gas_defrost_biofilm') aerosolScore += 55;
      if (frost.id === 'heavy_ice_solid_pack') aerosolScore += 30;
      const rawAerosol = arch.rawBaselineAerosolRisk || arch.baselineAerosolRisk || '';
      if (rawAerosol.includes('CRITICAL')) aerosolScore += 25;
      if (pan.id === 'shallow_25mm_uncovered') aerosolScore += 18;
      if (pan.id === 'deep_65mm_tight_foil') aerosolScore -= 20;
      aerosolScore = Math.max(5, Math.min(100, Math.round(aerosolScore)));

      outPulldown.textContent = \`\${pullDownMinutes.toFixed(1)} \${jsI18n.minUnit}\`;
      outDangerZone.textContent = \`\${dangerMinutes.toFixed(1)} \${jsI18n.minUnit}\`;
      outClostridium.textContent = \`+\${clostridiumLogGrowth.toFixed(2)} log₁₀\`;
      outCereus.textContent = cereusVerdict;
      outFrost.textContent = \`\${frostGrams} \${jsI18n.gramsUnit}\`;

      let aerosolColor = 'text-emerald-600 dark:text-emerald-400';
      let aerosolText = \`\${jsI18n.aerosolLow} (\${aerosolScore}/100)\`;
      if (aerosolScore >= 70) {
        aerosolColor = 'text-rose-600 dark:text-rose-400';
        aerosolText = \`\${jsI18n.aerosolHigh} (\${aerosolScore}/100)\`;
      } else if (aerosolScore >= 40) {
        aerosolColor = 'text-amber-600 dark:text-amber-400';
        aerosolText = \`\${jsI18n.aerosolModerate} (\${aerosolScore}/100)\`;
      }
      outAerosol.className = \`text-xl font-black font-mono \${aerosolColor}\`;
      outAerosol.textContent = aerosolText;

      const passes90Min = pullDownMinutes <= 90.0;
      const passesFda2Hr = dangerMinutes <= 120.0;
      const clostridiumSafe = clostridiumLogGrowth < 1.0;

      if (passes90Min && passesFda2Hr && clostridiumSafe && aerosolScore < 40) {
        statusPill.className = 'px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30';
        statusPill.textContent = jsI18n.statusCompliant;
        outPulldownSub.textContent = jsI18n.pulldownSubCompliant;
        outDangerSub.textContent = \`\${jsI18n.dangerSubHeadroomPre}\${(120 - dangerMinutes).toFixed(0)}\${jsI18n.dangerSubHeadroomPost}\`;
        outClostridium.className = 'text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400';
      } else if (passesFda2Hr && (!passes90Min || clostridiumLogGrowth >= 1.0 || aerosolScore >= 40)) {
        statusPill.className = 'px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/30';
        statusPill.textContent = jsI18n.statusWarning;
        outPulldownSub.textContent = \`\${jsI18n.pulldownSubWarningPrefix}\${(pullDownMinutes - 90).toFixed(1)} \${jsI18n.minUnit}\`;
        outDangerSub.textContent = jsI18n.dangerSubWarning;
        outClostridium.className = 'text-2xl font-black font-mono text-amber-600 dark:text-amber-400';
      } else {
        statusPill.className = 'px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/30';
        statusPill.textContent = jsI18n.statusCritical;
        outPulldownSub.textContent = \`\${jsI18n.pulldownSubCriticalPrefix}\${pullDownMinutes.toFixed(0)} \${jsI18n.minUnit})\`;
        outDangerSub.textContent = \`\${jsI18n.dangerSubCriticalPre}\${(dangerMinutes - 120).toFixed(0)}\${jsI18n.dangerSubCriticalPost}\`;
        outClostridium.className = 'text-2xl font-black font-mono text-rose-600 dark:text-rose-400';
      }

      if (pullDownMinutes > 90 || clostridiumLogGrowth >= 1.0) {
        outPrimaryRisk.textContent = \`\${jsI18n.riskHighPre}\${mat.name}\${jsI18n.riskHighMid}\${dangerMinutes.toFixed(1)}\${jsI18n.riskHighPost}\${clostridiumLogGrowth.toFixed(2)})\`;
        outMechanisms.textContent = \`\${jsI18n.mechHighPre}\${depth}\${jsI18n.mechHighMid1}\${(Bi).toFixed(2)}\${jsI18n.mechHighMid2}\${R_cond.toFixed(3)}\${jsI18n.mechHighPost}\`;
        outMitigations.textContent = jsI18n.mitigHigh;
      } else if (aerosolScore >= 60) {
        outPrimaryRisk.textContent = \`\${jsI18n.riskAerosolPre}\${velocity.toFixed(1)}\${jsI18n.riskAerosolPost}\`;
        outMechanisms.textContent = jsI18n.mechAerosol;
        outMitigations.textContent = jsI18n.mitigAerosol;
      } else {
        outPrimaryRisk.textContent = \`\${jsI18n.riskOptPre}\${dangerMinutes.toFixed(1)}\${jsI18n.riskOptPost}\`;
        outMechanisms.textContent = \`\${jsI18n.mechOptPre}\${velocity.toFixed(1)}\${jsI18n.mechOptPost}\`;
        outMitigations.textContent = jsI18n.mitigOpt;
      }
    }

    el('preset-gold')?.addEventListener('click', () => {
      chillerSelect.value = 'reach_in_10_pan_commercial_chiller';
      matrixSelect.value = 'dense_viscous_beef_stew';
      panSelect.value = 'standard_50mm_perforated_lid';
      frostSelect.value = 'pristine_clean_fins';
      velocitySlider.value = '6.5';
      tempSlider.value = '75.0';
      airTempSlider.value = '-32.0';
      depthSlider.value = '50';
      calculate();
    });

    el('preset-spore')?.addEventListener('click', () => {
      chillerSelect.value = 'aged_compromised_chiller_neglect';
      matrixSelect.value = 'dense_viscous_beef_stew';
      panSelect.value = 'overloaded_100mm_plastic_wrap';
      frostSelect.value = 'moderate_choked_frost';
      velocitySlider.value = '2.0';
      tempSlider.value = '85.0';
      airTempSlider.value = '-16.0';
      depthSlider.value = '100';
      calculate();
    });

    el('preset-aerosol')?.addEventListener('click', () => {
      chillerSelect.value = 'reach_in_10_pan_commercial_chiller';
      matrixSelect.value = 'poultry_bone_stock_broth';
      panSelect.value = 'shallow_25mm_uncovered';
      frostSelect.value = 'active_hot_gas_defrost_biofilm';
      velocitySlider.value = '5.8';
      tempSlider.value = '70.0';
      airTempSlider.value = '-22.0';
      depthSlider.value = '35';
      calculate();
    });

    el('preset-cereus')?.addEventListener('click', () => {
      chillerSelect.value = 'compact_countertop_5_pan_chiller';
      matrixSelect.value = 'cooked_bulk_starch_rice_potatoes';
      panSelect.value = 'deep_65mm_tight_foil';
      frostSelect.value = 'light_frost_buildup';
      velocitySlider.value = '3.0';
      tempSlider.value = '80.0';
      airTempSlider.value = '-20.0';
      depthSlider.value = '65';
      calculate();
    });

    [chillerSelect, matrixSelect, panSelect, frostSelect].forEach(sel => {
      sel?.addEventListener('change', calculate);
    });

    [velocitySlider, tempSlider, airTempSlider, depthSlider].forEach(slider => {
      slider?.addEventListener('input', calculate);
    });

    copyBtn?.addEventListener('click', () => {
      const archName = chillerSelect.options[chillerSelect.selectedIndex].text;
      const matName = matrixSelect.options[matrixSelect.selectedIndex].text;
      const panName = panSelect.options[panSelect.selectedIndex].text;
      const frostName = frostSelect.options[frostSelect.selectedIndex].text;

      const report = \`======================================================================\\n\` +
        \`\${jsI18n.repTitle}\\n\` +
        \`======================================================================\\n\` +
        \`\${jsI18n.repGenerated}: \${new Date().toISOString()}\\n\` +
        \`\${jsI18n.repStd}\\n\\n\` +
        \`\${jsI18n.repParams}\\n\` +
        \`- \${jsI18n.repArch}: \${archName}\\n\` +
        \`- \${jsI18n.repMatrix}: \${matName}\\n\` +
        \`- \${jsI18n.repPan}: \${panName} (\${jsI18n.repLayerDepth}: \${depthSlider.value} mm)\\n\` +
        \`- \${jsI18n.repFrost}: \${frostName}\\n\` +
        \`- \${jsI18n.repVel}: \${velocitySlider.value} m/s\\n\` +
        \`- \${jsI18n.repInitTemp}: \${tempSlider.value}°C\\n\` +
        \`- \${jsI18n.repAirTemp}: \${airTempSlider.value}°C\\n\\n\` +
        \`\${jsI18n.repTelemetry}\\n\` +
        \`- \${jsI18n.repPulldown}: \${outPulldown.textContent}\\n\` +
        \`- \${jsI18n.repDanger}: \${outDangerZone.textContent}\\n\` +
        \`- \${jsI18n.repClostridium}: \${outClostridium.textContent}\\n\` +
        \`- \${jsI18n.repCereus}: \${outCereus.textContent}\\n\` +
        \`- \${jsI18n.repFrostLoad}: \${outFrost.textContent}\\n\` +
        \`- \${jsI18n.repAerosol}: \${outAerosol.textContent}\\n\` +
        \`- \${jsI18n.repStatus}: \${statusPill.textContent}\\n\\n\` +
        \`\${jsI18n.repRiskEval}\\n\` +
        \`\${outPrimaryRisk.textContent.trim()}\\n\\n\` +
        \`\${jsI18n.repMechanisms}\\n\` +
        \`\${outMechanisms.textContent.trim()}\\n\\n\` +
        \`\${jsI18n.repMitigations}\\n\` +
        \`\${outMitigations.textContent.trim()}\\n\` +
        \`URL: \${toolUrl}\\n\` +
        \`======================================================================\`;

      navigator.clipboard.writeText(report).then(() => {
        copiedToast.classList.remove('hidden');
        setTimeout(() => copiedToast.classList.add('hidden'), 3500);
      });
    });

    calculate();
  })();
</script>`;

if (!src.includes('Related Cold-Chain & Rapid Cooling Safety Tools')) {
  src = src.replace(scriptAnchorRegex, `${CROSS_LINKS_STRIP}\n</div>\n${NEW_SCRIPT}`);
}

fs.writeFileSync(compPath, src, 'utf8');
console.log('✅ Successfully upgraded CommercialBlastChillerSporeModeler.astro across all 5 languages');
