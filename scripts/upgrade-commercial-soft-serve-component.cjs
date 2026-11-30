'use strict';
/**
 * Upgrade CommercialSoftServeListeriaModeler.astro to full elevated consumer tool standards:
 * - ITEM_I18N (5 languages: en, es, pt, zh-cn, ja)
 * - JS_STATUS_I18N (5 languages: en, es, pt, zh-cn, ja)
 * - localizedData object
 * - Cross-link strip to refrigerator-cross-contamination-modeler, commercial-ice-machine-biofilm-modeler, etc.
 * - Dynamic script using define:vars={{ modelData: localizedData, dict: d, jsI18n, toolUrl }}
 */
const fs = require('fs');
const path = require('path');

const compPath = path.join(__dirname, '../src/components/CommercialSoftServeListeriaModeler.astro');
let src = fs.readFileSync(compPath, 'utf8');

// 1. Build ITEM_I18N
const ITEM_I18N_CODE = `
const ITEM_I18N: Record<SupportedLanguage, {
  machineConfigurations: Record<string, { name: string }>;
  pasteurizationCyclePhases: Record<string, { name: string }>;
  biofilmAndComponentWearLevels: Record<string, { name: string }>;
  cleaningAndSanitizerRegimens: Record<string, { name: string }>;
  dairyMixAndDutyCycles: Record<string, { name: string }>;
}> = {
  en: {
    machineConfigurations: {
      heat_treatment_multi_flavor: { name: "Dual-Barrel Heat-Treatment Dispensing Freezer (Taylor C713 / C723 style, 2x 3.2-qt Cylinders, 2x 20-qt Hoppers)" },
      gravity_fed_commercial: { name: "Single-Flavor Gravity-Fed Heat-Treatment Soft-Serve Machine (Stoelting E131 / Taylor C708 style)" },
      pump_fed_high_overrun: { name: "High-Overrun Pressurized Gear Pump Soft-Serve Dispenser (Electro Freeze / Taylor High-Output)" },
      non_heat_treatment_manual: { name: "Traditional Manual-Clean Dispensing Freezer (Zero Heat Cycle, Daily Tear-Down Mandatory)" },
      compact_countertop_commercial: { name: "Compact Countertop Commercial Soft-Serve Machine (1.8-qt Barrel, Air-Cooled Condenser)" }
    },
    pasteurizationCyclePhases: {
      optimal_fda_pasteurization: { name: "Optimal FDA Food Code Pasteurization Cycle (152°F / 66.7°C for 35 min, 85-min Pull-Down)" },
      sublethal_heat_thermal_shock: { name: "Sub-Lethal Low-Temperature Pasteurization Hold (142°F / 61.1°C for 25 min)" },
      choked_condenser_cooling_failure: { name: "Choked Condenser Airflow / Slow Pull-Down (>240-min Dangerous Warm Incubator)" },
      aborted_cycle_lockout_bypass: { name: "Cycle Aborted / Lockout Override (Power Glitch, Hopper Low-Mix Trip)" }
    },
    biofilmAndComponentWearLevels: {
      factory_fresh_polished: { name: "Factory-Fresh Electropolished Cylinder (<0.4 µm Ra) & Brand New Delrin Blades" },
      routine_wear_3_months: { name: "Routine 90-Day Operational Wear (Minor Scuffing, Intact Elastomer O-Rings)" },
      worn_scored_barrel_blades: { name: "Scored Stainless Cylinder & Grooved Delrin Scraper Blades (>6 Months Unreplaced)" },
      chronic_unserviced_biofilm: { name: "Chronic Multi-Year Unserviced Cylinder, Pitted Stainless & Embrittled Seals (Tacoma Outbreak Vector)" }
    },
    cleaningAndSanitizerRegimens: {
      full_cip_chlorine_protocol: { name: "Complete OEM Protocol: Alkaline Detergent Wash + Acid Descale + 100 ppm Active Chlorine CIP" },
      quaternary_ammonium_soak: { name: "Standard Quaternary Ammonium Compound (200 ppm Quat Flush, No Acid Descaler)" },
      delayed_manual_breakdown: { name: "Skipped Teardown: Automated Heat Cycle Only (Exceeded 30+ Days Without Brush Cleaning)" },
      lukewarm_water_rinse: { name: "Water Flush Only (Zero Sanitizer, Complete Operator Neglect)" }
    },
    dairyMixAndDutyCycles: {
      high_volume_quick_service: { name: "High-Volume QSR Franchise (120+ Cones/hr, 10% Butterfat Dairy Mix, Daily Mix Turnover)" },
      extreme_summer_mall_patio: { name: "Summer Outdoor Kiosk / Non-Air-Conditioned Mall (34°C / 93°F Ambient, High Butterfat 14% Custard)" },
      low_turnover_hospital_elderly: { name: "Healthcare Facility / Hospital Cafeteria Low-Turnover (5 Cones/hr, Prolonged 72-hr Mix Residence)" }
    }
  },
  es: {
    machineConfigurations: {
      heat_treatment_multi_flavor: { name: "Congelador Dispensador con Tratamiento Térmico de Doble Cilindro (estilo Taylor C713 / C723, 2 cilindros de 3,2 qt, 2 tolvas de 20 qt)" },
      gravity_fed_commercial: { name: "Máquina de Helado Suave por Gravedad de un Sabor con Tratamiento Térmico (estilo Stoelting E131 / Taylor C708)" },
      pump_fed_high_overrun: { name: "Dispensador de Helado Suave Presurizado con Bomba de Engranajes y Alto Overrun (Electro Freeze / Taylor High-Output)" },
      non_heat_treatment_manual: { name: "Congelador Dispensador Tradicional de Limpieza Manual (Sin Ciclo Térmico, Desmontaje Diario Obligatorio)" },
      compact_countertop_commercial: { name: "Máquina Comercial Compacta de Helado Suave para Encimera (Cilindro de 1,8 qt, Condensador por Aire)" }
    },
    pasteurizationCyclePhases: {
      optimal_fda_pasteurization: { name: "Ciclo de Pasteurización Óptimo según FDA Food Code (152°F / 66,7°C por 35 min, Descenso en 85 min)" },
      sublethal_heat_thermal_shock: { name: "Retención Subletal a Baja Temperatura (142°F / 61,1°C por 25 min)" },
      choked_condenser_cooling_failure: { name: "Flujo de Aire del Condensador Obstruido / Descenso Lento (>240 min Incubadora Peligrosa)" },
      aborted_cycle_lockout_bypass: { name: "Ciclo Abortado / Anulación de Bloqueo (Fallo Eléctrico, Nivel Bajo de Mezcla)" }
    },
    biofilmAndComponentWearLevels: {
      factory_fresh_polished: { name: "Cilindro Electropulido de Fábrica (<0,4 µm Ra) y Cuchillas de Delrin Nuevas" },
      routine_wear_3_months: { name: "Desgaste Operativo de Rutina a 90 Días (Rozaduras Menores, Juntas Tóricas Intactas)" },
      worn_scored_barrel_blades: { name: "Cilindro Inoxidable Rayado y Cuchillas Rascadoras Delrin con Estrías (>6 Meses sin Reemplazar)" },
      chronic_unserviced_biofilm: { name: "Cilindro sin Mantenimiento Multianual, Inox con Picaduras y Juntas Quebradizas (Vector de Brote de Tacoma)" }
    },
    cleaningAndSanitizerRegimens: {
      full_cip_chlorine_protocol: { name: "Protocolo OEM Completo: Lavado Alcalino + Desincrustante Ácido + CIP de Cloro Activo a 100 ppm" },
      quaternary_ammonium_soak: { name: "Compuesto de Amonio Cuaternario Estándar (Enjuague con Quat a 200 ppm, sin Desincrustante Ácido)" },
      delayed_manual_breakdown: { name: "Desmontaje Omitido: Solo Ciclo Térmico Automático (>30 Días sin Cepillado Manual)" },
      lukewarm_water_rinse: { name: "Solo Enjuague con Agua (Cero Desinfectante, Negligencia Total del Operador)" }
    },
    dairyMixAndDutyCycles: {
      high_volume_quick_service: { name: "Franquicia de Comida Rápida de Alto Volumen (120+ conos/h, Mezcla al 10% de Grasa Butírica)" },
      extreme_summer_mall_patio: { name: "Quiosco Exterior de Verano / Centro Comercial sin Aire (34°C Ambiente, 14% de Grasa en Crema)" },
      low_turnover_hospital_elderly: { name: "Instalación Sanitaria / Cafetería Hospitalaria de Bajo Volumen (5 conos/h, 72 h de Permanencia)" }
    }
  },
  pt: {
    machineConfigurations: {
      heat_treatment_multi_flavor: { name: "Freezer Dispensador com Tratamento Térmico de Cilindro Duplo (estilo Taylor C713 / C723, 2 cilindros de 3,2 qt, 2 tolvas de 20 qt)" },
      gravity_fed_commercial: { name: "Máquina de Sorvete Soft por Gravidade de Sabor Único com Tratamento Térmico (estilo Stoelting E131 / Taylor C708)" },
      pump_fed_high_overrun: { name: "Dispensador de Sorvete Soft Pressurizado com Bomba de Engrenagens e Alto Overrun (Electro Freeze / Taylor High-Output)" },
      non_heat_treatment_manual: { name: "Freezer Dispensador Tradicional de Limpeza Manual (Sem Ciclo Térmico, Desmontagem Diária Obrigatória)" },
      compact_countertop_commercial: { name: "Máquina Comercial Compacta de Sorvete Soft para Bancada (Cilindro de 1,8 qt, Condensador a Ar)" }
    },
    pasteurizationCyclePhases: {
      optimal_fda_pasteurization: { name: "Ciclo de Pasteurização Ideal conforme FDA Food Code (152°F / 66,7°C por 35 min, Resfriamento em 85 min)" },
      sublethal_heat_thermal_shock: { name: "Retenção Subletal em Baixa Temperatura (142°F / 61,1°C por 25 min)" },
      choked_condenser_cooling_failure: { name: "Fluxo de Ar do Condensador Obstruído / Resfriamento Lento (>240 min Incubadora Perigosa)" },
      aborted_cycle_lockout_bypass: { name: "Ciclo Abortado / Neutralização do Bloqueio (Falha Elétrica, Nível Baixo de Mistura)" }
    },
    biofilmAndComponentWearLevels: {
      factory_fresh_polished: { name: "Cilindro Eletropolido de Fábrica (<0,4 µm Ra) e Lâminas de Delrin Novas" },
      routine_wear_3_months: { name: "Desgaste Operacional de Rotina de 90 Dias (Desgaste Menor, Anéis O-Ring Intactos)" },
      worn_scored_barrel_blades: { name: "Cilindro Inox Riscado e Lâminas Raspadoras Delrin com Sulcos (>6 Meses sem Troca)" },
      chronic_unserviced_biofilm: { name: "Cilindro sem Manutenção Plurianual, Inox com Picaduras e Vedações Quebradiças (Vetor do Surto de Tacoma)" }
    },
    cleaningAndSanitizerRegimens: {
      full_cip_chlorine_protocol: { name: "Protocolo OEM Completo: Lavagem Alcalina + Desincrustante Ácido + CIP de Cloro Ativo a 100 ppm" },
      quaternary_ammonium_soak: { name: "Composto de Quaternário de Amônio Padrão (Enxágue com Quat a 200 ppm, sem Desincrustante Ácido)" },
      delayed_manual_breakdown: { name: "Desmontagem Ignorada: Apenas Ciclo Térmico Automático (>30 Dias sem Escovação Manual)" },
      lukewarm_water_rinse: { name: "Apenas Enxágue com Água (Zero Desinfetante, Negligência Total do Operador)" }
    },
    dairyMixAndDutyCycles: {
      high_volume_quick_service: { name: "Franquia de Fast-Food de Alto Volume (120+ casquinhas/h, Mistura com 10% de Gordura Láctea)" },
      extreme_summer_mall_patio: { name: "Quiosque Externo de Verão / Shopping sem Ar-Condicionado (34°C Ambiente, 14% de Gordura)" },
      low_turnover_hospital_elderly: { name: "Ambiente Hospitalar / Cafeteria de Baixo Giro (5 casquinhas/h, 72 h de Retenção da Mistura)" }
    }
  },
  'zh-cn': {
    machineConfigurations: {
      heat_treatment_multi_flavor: { name: "双缸热处理分配冷冻机（Taylor C713 / C723 型，2个3.2夸脱冷冻缸，2个20夸脱储料斗）" },
      gravity_fed_commercial: { name: "单味重力进料热处理软冰淇淋机（Stoelting E131 / Taylor C708 型）" },
      pump_fed_high_overrun: { name: "高膨胀率齿轮泵加压软冰淇淋机（Electro Freeze / Taylor 高产型）" },
      non_heat_treatment_manual: { name: "传统手动清洗分配冷冻机（无加热循环，强制每日拆卸）" },
      compact_countertop_commercial: { name: "紧凑型商用台式软冰淇淋机（1.8夸脱缸，风冷冷凝器）" }
    },
    pasteurizationCyclePhases: {
      optimal_fda_pasteurization: { name: "符合FDA食品法典最佳巴氏杀菌循环（152°F / 66.7°C保温35分钟，85分钟拉下拉温）" },
      sublethal_heat_thermal_shock: { name: "亚致死低温杀菌保温（142°F / 61.1°C保温25分钟）" },
      choked_condenser_cooling_failure: { name: "冷凝器气流受阻 / 缓慢降温（>240分钟危险温热孵化区）" },
      aborted_cycle_lockout_bypass: { name: "循环中断 / 绕过安全锁定（电源闪断、储料斗低液位触发）" }
    },
    biofilmAndComponentWearLevels: {
      factory_fresh_polished: { name: "出厂镜面电解抛光缸体（<0.4 µm Ra）与全新Delrin工程刮刀" },
      routine_wear_3_months: { name: "常规90天运转磨损（轻微划痕，弹性体O形密封圈完好）" },
      worn_scored_barrel_blades: { name: "刮伤的不锈钢缸体与开槽磨损Delrin刮刀（超过6个月未更换）" },
      chronic_unserviced_biofilm: { name: "多年未维护缸体、点蚀不锈钢与脆化密封圈（塔科马暴发事件载体）" }
    },
    cleaningAndSanitizerRegimens: {
      full_cip_chlorine_protocol: { name: "完整原厂规程：碱性洗涤剂脱脂 + 酸性脱钙除乳石 + 100 ppm有效氯CIP杀菌" },
      quaternary_ammonium_soak: { name: "常规季铵盐冲洗（200 ppm季铵盐冲洗，未用酸性脱钙剂）" },
      delayed_manual_breakdown: { name: "省略手动拆解：仅依赖自动热循环（超过30天未做刷洗）" },
      lukewarm_water_rinse: { name: "仅温水冲洗（完全无消毒剂，操作严重失职）" }
    },
    dairyMixAndDutyCycles: {
      high_volume_quick_service: { name: "高客流快餐连锁（每小时120+甜筒，10%乳脂奶浆，每日原料周转）" },
      extreme_summer_mall_patio: { name: "夏季户外售货亭/无空调商场（环境温度34°C，14%高乳脂蛋奶浆）" },
      low_turnover_hospital_elderly: { name: "医疗机构/医院食堂低周转（每小时5支，奶浆滞留长达72小时）" }
    }
  },
  ja: {
    machineConfigurations: {
      heat_treatment_multi_flavor: { name: "自動加熱殺菌式ダブルシリンダーフリーザー（Taylor C713 / C723型、3.2qtシリンダー×2、20qtホッパー×2）" },
      gravity_fed_commercial: { name: "重力フィード式単胴自動加熱ソフトクリーム機（Stoelting E131 / Taylor C708型）" },
      pump_fed_high_overrun: { name: "加圧ギアポンプ式高オーバーランソフトクリームディスペンサー（Electro Freeze / Taylor高出力型）" },
      non_heat_treatment_manual: { name: "従来型手動分解清掃フリーザー（加熱サイクルなし、毎日完全分解必須）" },
      compact_countertop_commercial: { name: "卓上型コンパクト商用ソフトクリーム機（1.8qtシリンダー、空冷式凝縮器）" }
    },
    pasteurizationCyclePhases: {
      optimal_fda_pasteurization: { name: "FDA基準適合の最適加熱殺菌サイクル（152°F / 66.7°C 35分保持、85分急速冷却）" },
      sublethal_heat_thermal_shock: { name: "亜致死低温保持不全サイクル（142°F / 61.1°C 25分保持）" },
      choked_condenser_cooling_failure: { name: "凝縮器目詰まり・冷却遅延（>240分危険温度帯停滞・インキュベーター化）" },
      aborted_cycle_lockout_bypass: { name: "サイクル異常中断・ロックアウトバイパス（瞬低・ホッパー原料切れ異常）" }
    },
    biofilmAndComponentWearLevels: {
      factory_fresh_polished: { name: "工場出荷時電解研磨シリンダー（<0.4 µm Ra）＆新品Delrinブレード" },
      routine_wear_3_months: { name: "90日稼働の通常摩耗（微細擦過痕、健全なOリング）" },
      worn_scored_barrel_blades: { name: "線傷シリンダー＆樹脂ブレード微細亀裂（6ヶ月超未交換）" },
      chronic_unserviced_biofilm: { name: "長期放置シリンダー、孔食ステンレス＆劣化パッキン（米タコマ集団感染因子）" }
    },
    cleaningAndSanitizerRegimens: {
      full_cip_chlorine_protocol: { name: "純正3段階洗浄：アルカリ洗浄＋酸脱灰ミルクリムーバー＋100 ppm塩素CIP" },
      quaternary_ammonium_soak: { name: "標準逆性石鹸洗浄（200 ppmクアット通水、酸洗浄なし）" },
      delayed_manual_breakdown: { name: "手動分解サボり：自動加熱サイクルのみ依存（30日超手動ブラシ清掃未実施）" },
      lukewarm_water_rinse: { name: "ぬるま湯すすぎのみ（消毒剤ゼロ、完全放置）" }
    },
    dairyMixAndDutyCycles: {
      high_volume_quick_service: { name: "高回転ファストフード店（120個/時、乳脂肪分10%、日常原料入替）" },
      extreme_summer_mall_patio: { name: "酷暑期屋外キオスク/非空調モール（室温34°C、濃厚カスタード14%乳脂肪）" },
      low_turnover_hospital_elderly: { name: "医療施設/病院カフェ低回転運用（5個/時、原料乳72時間長期停滞）" }
    }
  }
};
`;

// 2. Build JS_STATUS_I18N
const JS_STATUS_I18N_CODE = `
const JS_STATUS_I18N: Record<SupportedLanguage, {
  toleranceUnit: string;
  pullDownCompliant: string;
  pullDownDanger: string;
  harborLow: string;
  harborElevated: string;
  harborCritical: string;
  violManual: string;
  violTemp: string;
  violPullDown: string;
  violTeardown: string;
  warnLogKill: string;
  compliantFda: string;
  badgeOptimal: string;
  badgeElevated: string;
  badgeCritical: string;
  descOptimal: string;
  descElevated: string;
  descCritical: string;
  mechOptimal: string;
  mechElevated: string;
  mechCritical: string;
  mitigOptimal: string;
  mitigElevated: string;
  mitigCritical: string;
  repTitle: string;
  repArch: string;
  repPhase: string;
  repWear: string;
  repSanit: string;
  repTemp: string;
  repPullDown: string;
  repTeardown: string;
  repKill: string;
  repRecalc: string;
  repPullStatus: string;
  repHarbor: string;
  repFda: string;
  repRisk: string;
  repStd: string;
}> = {
  en: {
    toleranceUnit: "x Sanitizer Tolerance",
    pullDownCompliant: "(Compliant <120m)",
    pullDownDanger: "(DANGER: Warm Incubator)",
    harborLow: "Low Harborage",
    harborElevated: "Elevated Niche",
    harborCritical: "Critical Biofilm Harbor",
    violManual: "VIOLATION: Non-Heat Dispenser Requires 24-Hr Teardown",
    violTemp: "VIOLATION: Sub-150°F Inadequate Pasteurization Temp",
    violPullDown: "VIOLATION: Dangerous Slow Cooling Curve (>4 Hours)",
    violTeardown: "VIOLATION: 28-Day Maximum Teardown Interval Exceeded",
    warnLogKill: "WARNING: Insufficient Log Reduction in Biofilm Niche",
    compliantFda: "COMPLIANT: FDA Food Code § 4-402.12 Validated",
    badgeOptimal: "OPTIMAL / SAFE",
    badgeElevated: "ELEVATED RISK",
    badgeCritical: "CRITICAL CONTAMINATION",
    descOptimal: "Minimal microbiological risk. High-temperature pasteurization (>=150°F) combined with rapid pull-down (<120m) achieves over 6-log lethality.",
    descElevated: "Elevated biofilm persistence risk. Micro-crevices on worn scraper blades or prolonged mix residence reduce net lethality below 5-log kill.",
    descCritical: "Extreme outbreak hazard (Tacoma outbreak profile). Pasteurization failure, scratched cylinder barrels, or overdue teardown creates persistent Listeria colonisation.",
    mechOptimal: "Thermal denaturation destroys cell membranes and ribosomal subunits of Listeria monocytogenes. Polished cylinder walls and intact scraper blades leave no micro-niche for biofilm persistence.",
    mechElevated: "Sub-lethal exposure induces heat-shock protein expression (GroEL/DnaK), allowing phenotypic persister cells to survive within extracellular polymeric substance (EPS) matrices.",
    mechCritical: "Psychrotolerant Listeria monocytogenes multiplies during slow pull-down or sub-lethal warm hold. Sessile cells exhibit 100x–300x resistance to sanitizers under protective butterfat layers.",
    mitigOptimal: "Maintain verified 14-day teardown schedule. Lubricate draw valves and prime plugs with food-grade Petro-Gel/Haynes silicone lubricant.",
    mitigElevated: "Perform prompt manual brush teardown within 48 hours. Replace Delrin scraper blades and execute full alkaline milkstone wash.",
    mitigCritical: "IMMEDIATE EQUIPMENT LOCKOUT. Discard all dairy mix immediately. Perform full chemical descaling, replace beater assembly and O-rings, and verify 0 CFU/mL swab clearance before restarting.",
    repTitle: "=== ISITKITCHENSAFE COMMERCIAL SOFT-SERVE LISTERIA PERSISTENCE AUDIT ===",
    repArch: "Freezer Architecture",
    repPhase: "Pasteurization Phase",
    repWear: "Wear & Topography",
    repSanit: "Sanitizer Regimen",
    repTemp: "Peak Pasteurization Temp",
    repPullDown: "Cooling Pull-Down",
    repTeardown: "Days Since Teardown",
    repKill: "Net Listeria Kill",
    repRecalc: "Biofilm Recalcitrance",
    repPullStatus: "Pull-Down Status",
    repHarbor: "Harborage Risk Score",
    repFda: "FDA Food Code Status",
    repRisk: "Risk Classification",
    repStd: "Audit standard: FDA Food Code 2022 § 4-402.12 | NSF/ANSI 6 | CDC Outbreak Protocol"
  },
  es: {
    toleranceUnit: "x Tolerancia a Desinfectantes",
    pullDownCompliant: "(Conforme <120 min)",
    pullDownDanger: "(PELIGRO: Incubadora Cálida)",
    harborLow: "Bajo Refugio",
    harborElevated: "Nicho Elevado",
    harborCritical: "Refugio Crítico de Biopelícula",
    violManual: "INFRACCIÓN: Dispensador sin Calor Exige Desmontaje Diario en 24h",
    violTemp: "INFRACCIÓN: Temp Sub-150°F Inadecuada para Pasteurización",
    violPullDown: "INFRACCIÓN: Curva de Enfriamiento Peligrosamente Lenta (>4 Horas)",
    violTeardown: "INFRACCIÓN: Superado el Límite Máximo de 28 Días sin Desmontaje",
    warnLogKill: "ADVERTENCIA: Reducción Logarítmica Insuficiente en Nicho de Biopelícula",
    compliantFda: "CONFORME: FDA Food Code 2022 § 4-402.12 Validado",
    badgeOptimal: "ÓPTIMO / SEGURO",
    badgeElevated: "RIESGO ELEVADO",
    badgeCritical: "CONTAMINACIÓN CRÍTICA",
    descOptimal: "Riesgo microbiológico mínimo. La pasteurización a alta temperatura (>=150°F) combinada con enfriamiento rápido (<120 min) logra más de 6 reducciones logarítmicas.",
    descElevated: "Riesgo elevado de persistencia de biopelículas. Microranuras en cuchillas desgastadas o permanencia prolongada reducen la letalidad por debajo de 5 log.",
    descCritical: "Riesgo extremo de brote epidémico (perfil brote Tacoma). Fallo de pasteurización, cilindro rayado o falta de desmontaje generan colonización persistente por Listeria.",
    mechOptimal: "La desnaturalización térmica destruye membranas celulares y subunidades ribosómicas de Listeria. Las paredes pulidas y cuchillas intactas no dejan micronichos.",
    mechElevated: "La exposición subletal induce proteínas de choque térmico (GroEL/DnaK), permitiendo la supervivencia de células persistentes en matrices EPS.",
    mechCritical: "Listeria monocytogenes psicrotolerante se multiplica durante el enfriamiento lento. Las células sésiles exhiben resistencia 100x-300x bajo capas de grasa láctea.",
    mitigOptimal: "Mantenga un programa estricto de desmontaje cada 14 días. Lubrique válvulas y tapones con lubricante apto para uso alimentario.",
    mitigElevated: "Realice un desmontaje manual con cepillo en menos de 48 horas. Reemplace las cuchillas Delrin y aplique lavado alcalino contra piedra de leche.",
    mitigCritical: "BLOQUEO INMEDIATO DEL EQUIPO. Deseche toda la mezcla láctea. Realice descalcificación química completa, reemplace batidor y juntas tóricas antes de reiniciar.",
    repTitle: "=== ISITKITCHENSAFE AUDITORÍA DE PERSISTENCIA DE LISTERIA EN HELADO SUAVE ===",
    repArch: "Arquitectura del Congelador",
    repPhase: "Fase de Pasteurización",
    repWear: "Desgaste y Topografía",
    repSanit: "Régimen de Desinfección",
    repTemp: "Temp Pico de Pasteurización",
    repPullDown: "Descenso de Enfriamiento",
    repTeardown: "Días desde Desmontaje",
    repKill: "Reducción Neta de Listeria",
    repRecalc: "Recalcitrancia de Biopelícula",
    repPullStatus: "Estado de Enfriamiento",
    repHarbor: "Puntuación de Refugio",
    repFda: "Estado FDA Food Code",
    repRisk: "Clasificación de Riesgo",
    repStd: "Estándar de auditoría: FDA Food Code 2022 § 4-402.12 | NSF/ANSI 6 | Protocolo de Brotes CDC"
  },
  pt: {
    toleranceUnit: "x Tolerância a Desinfetantes",
    pullDownCompliant: "(Conforme <120 min)",
    pullDownDanger: "(PERIGO: Incubadora Morna)",
    harborLow: "Baixo Abrigo",
    harborElevated: "Nicho Elevado",
    harborCritical: "Abrigo Crítico de Biofilme",
    violManual: "INFRAÇÃO: Dispensador sem Calor Exige Desmontagem Diária em 24h",
    violTemp: "INFRAÇÃO: Temp Sub-150°F Inadequada para Pasteurização",
    violPullDown: "INFRAÇÃO: Curva de Resfriamento Perigosamente Lenta (>4 Horas)",
    violTeardown: "INFRAÇÃO: Superado Limite Máximo de 28 Dias sem Desmontagem",
    warnLogKill: "AVISO: Redução Logarítmica Insuficiente em Nicho de Biofilme",
    compliantFda: "CONFORME: FDA Food Code 2022 § 4-402.12 Validado",
    badgeOptimal: "IDEAL / SEGURO",
    badgeElevated: "RISCO ELEVADO",
    badgeCritical: "CONTAMINAÇÃO CRÍTICA",
    descOptimal: "Risco microbiológico mínimo. Pasteurização em alta temperatura (>=150°F) combinada com resfriamento rápido (<120 min) atinge mais de 6 reduções logarítmicas.",
    descElevated: "Risco elevado de persistência de biofilme. Microrranhuras em lâminas gastas ou retenção prolongada reduzem a letalidade líquida abaixo de 5 log.",
    descCritical: "Risco extremo de surto epidêmico (perfil do surto de Tacoma). Falha na pasteurização, cilindro riscado ou falta de desmontagem geram colonização persistente por Listeria.",
    mechOptimal: "Desnaturação térmica destrói membranas celulares e ribossomos de Listeria. Cilindros polidos e lâminas intactas não deixam micronichos.",
    mechElevated: "Exposição subletal induz proteínas de choque térmico (GroEL/DnaK), permitindo que células persistentes sobrevivam em matrizes EPS.",
    mechCritical: "Listeria monocytogenes psicrótrofa se multiplica durante o resfriamento lento. Células sésseis exibem resistência 100x a 300x sob camadas de gordura láctea.",
    mitigOptimal: "Mantenha cronograma rigoroso de desmontagem a cada 14 dias. Lubrifique válvulas e tampas com lubrificante atóxico para alimentos.",
    mitigElevated: "Realize desmontagem manual com escova em até 48 horas. Substitua lâminas Delrin e execute lavagem alcalina desincrustante.",
    mitigCritical: "BLOQUEIO IMEDIATO DO EQUIPAMENTO. Descarte toda a mistura láctea. Realize descalcificação química completa e troque o batedor e vedações antes de religar.",
    repTitle: "=== ISITKITCHENSAFE AUDITORIA DE PERSISTÊNCIA DE LISTERIA EM SORVETE SOFT ===",
    repArch: "Arquitetura do Freezer",
    repPhase: "Fase de Pasteurização",
    repWear: "Desgaste e Topografia",
    repSanit: "Regime de Sanitização",
    repTemp: "Temp Pico de Pasteurização",
    repPullDown: "Resfriamento Pull-Down",
    repTeardown: "Dias desde Desmontagem",
    repKill: "Redução Líquida de Listeria",
    repRecalc: "Recalcitrância do Biofilme",
    repPullStatus: "Status de Resfriamento",
    repHarbor: "Escore de Abrigo",
    repFda: "Status FDA Food Code",
    repRisk: "Classificação de Risco",
    repStd: "Padrão de auditoria: FDA Food Code 2022 § 4-402.12 | NSF/ANSI 6 | Protocolo de Surtos CDC"
  },
  'zh-cn': {
    toleranceUnit: "倍 消毒剂抗性耐受",
    pullDownCompliant: "(合规 <120分钟)",
    pullDownDanger: "(危险：温热孵化器)",
    harborLow: "低病原附着",
    harborElevated: "中度微槽附着",
    harborCritical: "重度生物膜潜伏",
    violManual: "违规：非加热型机器强制每24小时手动拆卸清洗",
    violTemp: "违规：巴氏杀菌温度低于150°F法定下限",
    violPullDown: "违规：降温过缓形成危险温热孵化区(>4小时)",
    violTeardown: "违规：超过28天法定最长拆卸清洗间隔",
    warnLogKill: "警示：生物膜微隙内致死对数值不足",
    compliantFda: "合规：符合FDA食品法典2022年§ 4-402.12规定",
    badgeOptimal: "最佳 / 安全",
    badgeElevated: "中度风险",
    badgeCritical: "极重度污染",
    descOptimal: "微生物风险极低。>=150°F高温巴氏杀菌配合120分钟内快速拉下冷冻，实现6-log以上对数灭活率。",
    descElevated: "生物膜残存风险上升。磨损刮刀微缝隙或奶浆滞留使净杀灭率跌至5-log以下。",
    descCritical: "致命暴发极端危险（塔科马致死疫情模型）。杀菌失效、缸体拉伤刮花或逾期未拆洗导致李斯特菌永久定植。",
    mechOptimal: "热变性彻底破坏单核细胞增生李斯特菌细胞膜与核糖体亚基。出厂级镜面缸壁与全新刮刀不给细菌留下附着微缝隙。",
    mechElevated: "亚致死加热激发热休克蛋白(GroEL/DnaK)表达，使表型耐受菌在胞外多聚物(EPS)基质屏障下存活。",
    mechCritical: "嗜冷性李斯特菌在缓慢降温或不完全保温阶段快速增殖。在乳脂保护层下，固着态细菌对化学消毒剂表现出100至300倍极高抗性。",
    mitigOptimal: "严守每14天全面拆卸刷洗制度。使用食品级润滑脂为出料阀及排气塞重新涂抹润滑。",
    mitigElevated: "在48小时内执行人工物理拆卸刷洗。强制更换Delrin塑料刮刀并用碱性去乳石清洗液洗涤。",
    mitigCritical: "立即停机上锁！立即倾倒废弃所有料筒奶浆。执行全套化学酸洗脱钙，更换搅拌组件及全部O形圈，涂抹取样确认0菌落后方可重启。",
    repTitle: "=== ISITKITCHENSAFE 商用软冰淇淋机李斯特菌持久性安全审计报告 ===",
    repArch: "冷冻机结构配置",
    repPhase: "巴氏杀菌循环阶段",
    repWear: "磨损与微观表面状态",
    repSanit: "清洁消毒方案",
    repTemp: "杀菌最高中心温度",
    repPullDown: "降温拉下所用时间",
    repTeardown: "距上次拆洗已过天数",
    repKill: "李斯特菌净杀灭对数值",
    repRecalc: "生物膜抗性耐受乘数",
    repPullStatus: "拉温降温状态判定",
    repHarbor: "微槽藏匿风险评分",
    repFda: "FDA食品法典合规判定",
    repRisk: "风险等级分类",
    repStd: "审计标准：FDA食品法典2022年§ 4-402.12 | NSF第6号标准 | CDC疫情调查规程"
  },
  ja: {
    toleranceUnit: "倍 消毒剤耐性倍率",
    pullDownCompliant: "(適合 <120分)",
    pullDownDanger: "(危険：温熱培養器化)",
    harborLow: "低潜伏リスク",
    harborElevated: "注意レベル",
    harborCritical: "重大バイオフィルム巣窟",
    violManual: "重大違反：非加熱型フリーザーは24時間毎の完全手動分解清掃が義務です",
    violTemp: "重大違反：加熱殺菌温度が法定基準150°F未満で殺菌不全です",
    violPullDown: "重大違反：冷却遅延により4時間以上危険温度帯に滞留しています",
    violTeardown: "重大違反：法定上限の28日を超えて完全手動分解清掃が未実施です",
    warnLogKill: "警告：バイオフィルム微小間隙における対数殺菌効果が不十分です",
    compliantFda: "適合：FDA Food Code 2022 § 4-402.12 法定基準クリア",
    badgeOptimal: "最適 / 安全",
    badgeElevated: "感染リスク上昇",
    badgeCritical: "重大汚染バイオハザード",
    descOptimal: "微生物学的リスクは極めて僅少です。150°F以上の確実な加熱殺菌と120分以内の急速冷却により6-log以上の完全殺滅を達成しています。",
    descElevated: "バイオフィルム潜伏リスクが上昇しています。摩耗した樹脂ブレードの微細亀裂や原料乳の長期停滞により実効殺菌効果が低下しています。",
    descCritical: "致死性食中毒の極めて高い危険性（米タコマ集団感染事例）。殺菌不全、シリンダーの線傷、分解清掃怠慢によりリステリア菌が恒久定着しています。",
    mechOptimal: "熱変性によりリステリア菌の細胞膜とリボソームが破壊されます。鏡面研磨シリンダーと新品ブレードがバイオフィルムの足場を排除します。",
    mechElevated: "中途半端な加熱が熱ショックタンパク質(GroEL/DnaK)の発現を誘導し、EPSマトリックス内の残存菌が耐熱性を獲得しています。",
    mechCritical: "好冷性リステリア菌が緩慢な冷却中や不全加熱中に爆発的に増殖します。乳脂肪膜下の固着細胞は消毒剤に対して100〜300倍の耐性を示します。",
    mitigOptimal: "14日毎の完全分解ブラシ洗浄スケジュールを厳守してください。プランジャーやOリングには食品機械用シリコングリスを再塗布してください。",
    mitigElevated: "48時間以内に手動ブラシ清掃を実施してください。Delrin製スクレーパーブレードを交換し、アルカリ性ミルクリムーバー洗浄を行ってください。",
    mitigCritical: "直ちに機械を運転停止・施錠してください！原料乳を全量廃棄し、酸脱灰ケミカル洗浄、ビーターおよびOリング全交換を実施してください。",
    repTitle: "=== ISITKITCHENSAFE 業務用ソフトクリームフリーザー微生物安全性監査レポート ===",
    repArch: "フリーザー冷却構造",
    repPhase: "加熱殺菌フェーズ",
    repWear: "摩耗＆表面性状",
    repSanit: "定置洗浄・殺菌仕様",
    repTemp: "加熱殺菌中心温度",
    repPullDown: "冷却所要時間",
    repTeardown: "手動分解洗浄経過日数",
    repKill: "リステリア菌対数殺滅値",
    repRecalc: "バイオフィルム耐性倍率",
    repPullStatus: "冷却プルダウン判定",
    repHarbor: "微小隙間潜伏指数",
    repFda: "FDA法規適合判定",
    repRisk: "総合リスク分類",
    repStd: "監査準拠：FDA Food Code 2022 § 4-402.12 | NSF/ANSI 6 | CDC感染症調査プロトコル"
  }
};
`;

// Insert ITEM_I18N and JS_STATUS_I18N right after DICTIONARY
const dictEndIdx = src.indexOf('const d = DICTIONARY[lang] || DICTIONARY.en;');
if (dictEndIdx !== -1) {
  const frontmatterInjection = `
${ITEM_I18N_CODE}

${JS_STATUS_I18N_CODE}

const itemI18n = ITEM_I18N[lang] || ITEM_I18N.en;
const jsI18n = JS_STATUS_I18N[lang] || JS_STATUS_I18N.en;

const localizedMachines = softServeData.machineConfigurations.map((m) => ({
  ...m,
  name: itemI18n.machineConfigurations[m.id]?.name || m.name
}));

const localizedPhases = softServeData.pasteurizationCyclePhases.map((p) => ({
  ...p,
  name: itemI18n.pasteurizationCyclePhases[p.id]?.name || p.name
}));

const localizedWear = softServeData.biofilmAndComponentWearLevels.map((w) => ({
  ...w,
  name: itemI18n.biofilmAndComponentWearLevels[w.id]?.name || w.name
}));

const localizedCleanings = softServeData.cleaningAndSanitizerRegimens.map((c) => ({
  ...c,
  name: itemI18n.cleaningAndSanitizerRegimens[c.id]?.name || c.name
}));

const localizedDuties = softServeData.dairyMixAndDutyCycles.map((d) => ({
  ...d,
  name: itemI18n.dairyMixAndDutyCycles[d.id]?.name || d.name
}));

const localizedData = {
  ...softServeData,
  machineConfigurations: localizedMachines,
  pasteurizationCyclePhases: localizedPhases,
  biofilmAndComponentWearLevels: localizedWear,
  cleaningAndSanitizerRegimens: localizedCleanings,
  dairyMixAndDutyCycles: localizedDuties
};

const localePrefix = lang === 'en' ? '' : \`/\${lang}\`;
const toolUrl = \`https://isitkitchensafe.com\${localePrefix}/tools/commercial-soft-serve-listeria-modeler/\`;
`;

  src = src.slice(0, dictEndIdx) + frontmatterInjection + src.slice(dictEndIdx);
}

// Replace softServeData.<arrays> with localized<Arrays> in template
src = src.replace(/softServeData\.machineConfigurations/g, 'localizedMachines');
src = src.replace(/softServeData\.pasteurizationCyclePhases/g, 'localizedPhases');
src = src.replace(/softServeData\.biofilmAndComponentWearLevels/g, 'localizedWear');
src = src.replace(/softServeData\.cleaningAndSanitizerRegimens/g, 'localizedCleanings');
src = src.replace(/softServeData\.dairyMixAndDutyCycles/g, 'localizedDuties');

// Add cross links strip before </div> closing the root
const CROSS_LINKS_STRIP = `
  <!-- Related Kitchen Safety Tools Strip -->
  <div class="mt-10 border-t border-hairline pt-6">
    <p class="text-xs font-bold uppercase tracking-wider text-muted mb-3">
      {lang === 'es' ? 'Herramientas de Seguridad de Refrigeración Relacionadas' :
       lang === 'pt' ? 'Ferramentas Relacionadas de Segurança de Refrigeração' :
       lang === 'zh-cn' ? '相关冷冻冷藏与微生物安全工具' :
       lang === 'ja' ? '関連する冷蔵・衛生エンジニアリングツール' :
       'Related Cold-Chain & Microbial Safety Tools'}
    </p>
    <div class="flex flex-wrap gap-2.5">
      <a href={\`\${localePrefix}/tools/refrigerator-cross-contamination-modeler/\`} class="text-xs font-medium px-3.5 py-2 rounded-xl bg-surface-soft hover:bg-surface-strong border border-hairline text-ink transition-colors flex items-center gap-1.5">
        <span>🥩</span> {lang === 'es' ? 'Contaminación Cruzada en Frigorífico' : lang === 'pt' ? 'Contaminação Cruzada na Geladeira' : lang === 'zh-cn' ? '冰箱交叉污染风险模型' : lang === 'ja' ? '冷蔵庫交差汚染リスクモデラー' : 'Refrigerator Cross-Contamination Modeler'} &rarr;
      </a>
      <a href={\`\${localePrefix}/tools/commercial-ice-machine-biofilm-modeler/\`} class="text-xs font-medium px-3.5 py-2 rounded-xl bg-surface-soft hover:bg-surface-strong border border-hairline text-ink transition-colors flex items-center gap-1.5">
        <span>🧊</span> {lang === 'es' ? 'Modelador de Biopelículas en Máquinas de Hielo' : lang === 'pt' ? 'Modelador de Biofilme em Máquinas de Gelo' : lang === 'zh-cn' ? '商用制冰机生物膜模型' : lang === 'ja' ? '商用製氷機バイオフィルムモデラー' : 'Commercial Ice Machine Biofilm Modeler'} &rarr;
      </a>
      <a href={\`\${localePrefix}/tools/refrigerator-defrost-safety-modeler/\`} class="text-xs font-medium px-3.5 py-2 rounded-xl bg-surface-soft hover:bg-surface-strong border border-hairline text-ink transition-colors flex items-center gap-1.5">
        <span>❄️</span> {lang === 'es' ? 'Seguridad en Descongelación' : lang === 'pt' ? 'Segurança no Descongelamento' : lang === 'zh-cn' ? '冰箱除霜安全模型' : lang === 'ja' ? '冷蔵庫デフロスト安全モデラー' : 'Refrigerator Defrost Safety Modeler'} &rarr;
      </a>
      <a href={\`\${localePrefix}/tools/appliance-descaling-calculator/\`} class="text-xs font-medium px-3.5 py-2 rounded-xl bg-surface-soft hover:bg-surface-strong border border-hairline text-ink transition-colors flex items-center gap-1.5">
        <span>🍋</span> {lang === 'es' ? 'Calculadora de Descalcificación' : lang === 'pt' ? 'Calculadora de Descalcificação' : lang === 'zh-cn' ? '家电除垢计算器' : lang === 'ja' ? '機器スケール除去計算機' : 'Appliance Descaling Calculator'} &rarr;
      </a>
    </div>
  </div>
`;

// Insert cross links strip right before the closing `</div>\n\n<script`
const scriptAnchor = /<\/div>\s*<script is:inline define:vars=\{[\s\S]*?\}>/;
src = src.replace(scriptAnchor, (m) => `${CROSS_LINKS_STRIP}\n</div>\n\n<script is:inline define:vars={{ modelData: localizedData, dict: d, jsI18n, toolUrl }}>`);

// Update client script to use modelData instead of softServeData and jsI18n for strings
src = src.replace(/softServeData/g, 'modelData');

// Replace recalcitrance Val
src = src.replace(
  /recalcitranceVal\.textContent = `\$\{recalcitranceMultiplier\.toFixed\(1\)\}x Sanitizer Tolerance`;/,
  'recalcitranceVal.textContent = `${recalcitranceMultiplier.toFixed(1)} ${jsI18n.toleranceUnit}`;'
);

// Replace pulldownDangerVal
src = src.replace(
  /pulldownDangerVal\.textContent = `\$\{pullDownMinutes\} min \$\{pullDownMinutes <= 120 \? '\(Compliant <120m\)' : '\(DANGER: Warm Incubator\)'\}`;/,
  'pulldownDangerVal.textContent = `${pullDownMinutes} min ${pullDownMinutes <= 120 ? jsI18n.pullDownCompliant : jsI18n.pullDownDanger}`;'
);

// Replace harborVal
src = src.replace(
  /harborVal\.textContent = `\$\{harborScore\} \/ 100 \(\$\{harborScore < 30 \? 'Low Harborage' : harborScore < 65 \? 'Elevated Niche' : 'Critical Biofilm Harbor'\}\)`;/,
  'harborVal.textContent = `${harborScore} / 100 (${harborScore < 30 ? jsI18n.harborLow : harborScore < 65 ? jsI18n.harborElevated : jsI18n.harborCritical})`;'
);

// Replace compliance strings
src = src.replace(
  /complianceText = "VIOLATION: Non-Heat Dispenser Requires 24-Hr Teardown";/,
  'complianceText = jsI18n.violManual;'
);
src = src.replace(
  /complianceText = "VIOLATION: Sub-150°F Inadequate Pasteurization Temp";/,
  'complianceText = jsI18n.violTemp;'
);
src = src.replace(
  /complianceText = "VIOLATION: Dangerous Slow Cooling Curve \(>4 Hours\)";/,
  'complianceText = jsI18n.violPullDown;'
);
src = src.replace(
  /complianceText = "VIOLATION: 28-Day Maximum Teardown Interval Exceeded";/,
  'complianceText = jsI18n.violTeardown;'
);
src = src.replace(
  /complianceText = "WARNING: Insufficient Log Reduction in Biofilm Niche";/,
  'complianceText = jsI18n.warnLogKill;'
);
src = src.replace(
  /complianceText = "COMPLIANT: FDA Food Code § 4-402\.12 Validated";/,
  'complianceText = jsI18n.compliantFda;'
);

// Replace riskBadge and descriptions
src = src.replace(/riskBadge\.textContent = "OPTIMAL \/ SAFE";/, 'riskBadge.textContent = jsI18n.badgeOptimal;');
src = src.replace(/riskDesc\.textContent = "Minimal microbiological risk[\s\S]*?lethality\.";/, 'riskDesc.textContent = jsI18n.descOptimal;');
src = src.replace(/mechanismDesc\.textContent = "Thermal denaturation destroys[\s\S]*?persistence\.";/, 'mechanismDesc.textContent = jsI18n.mechOptimal;');
src = src.replace(/mitigationDesc\.textContent = "Maintain verified 14-day teardown[\s\S]*?lubricant\.";/, 'mitigationDesc.textContent = jsI18n.mitigOptimal;');

src = src.replace(/riskBadge\.textContent = "ELEVATED RISK";/, 'riskBadge.textContent = jsI18n.badgeElevated;');
src = src.replace(/riskDesc\.textContent = "Elevated biofilm persistence risk[\s\S]*?kill\.";/, 'riskDesc.textContent = jsI18n.descElevated;');
src = src.replace(/mechanismDesc\.textContent = "Sub-lethal exposure induces[\s\S]*?matrices\.";/, 'mechanismDesc.textContent = jsI18n.mechElevated;');
src = src.replace(/mitigationDesc\.textContent = "Perform prompt manual brush teardown[\s\S]*?wash\.";/, 'mitigationDesc.textContent = jsI18n.mitigElevated;');

src = src.replace(/riskBadge\.textContent = "CRITICAL CONTAMINATION";/, 'riskBadge.textContent = jsI18n.badgeCritical;');
src = src.replace(/riskDesc\.textContent = "Extreme outbreak hazard[\s\S]*?colonisation\.";/, 'riskDesc.textContent = jsI18n.descCritical;');
src = src.replace(/mechanismDesc\.textContent = "Psychrotolerant Listeria monocytogenes[\s\S]*?layers\.";/, 'mechanismDesc.textContent = jsI18n.mechCritical;');
src = src.replace(/mitigationDesc\.textContent = "IMMEDIATE EQUIPMENT LOCKOUT[\s\S]*?restarting\.";/, 'mitigationDesc.textContent = jsI18n.mitigCritical;');

// Replace copy report strings
src = src.replace(
  /const report = `=== ISITKITCHENSAFE COMMERCIAL SOFT-SERVE LISTERIA PERSISTENCE AUDIT ===\\n`[\s\S]*?`Audit standard: FDA Food Code 2022 § 4-402\.12 \| NSF\/ANSI 6 \| CDC Outbreak Protocol`;/,
  `const report = \`\${jsI18n.repTitle}\\n\` +
          \`Date: \${new Date().toISOString()}\\n\` +
          \`\${jsI18n.repArch}: \${machineSelect.options[machineSelect.selectedIndex].text}\\n\` +
          \`\${jsI18n.repPhase}: \${phaseSelect.options[phaseSelect.selectedIndex].text}\\n\` +
          \`\${jsI18n.repWear}: \${wearSelect.options[wearSelect.selectedIndex].text}\\n\` +
          \`\${jsI18n.repSanit}: \${cleaningSelect.options[cleaningSelect.selectedIndex].text}\\n\` +
          \`\${jsI18n.repTemp}: \${tempVal.textContent}\\n\` +
          \`\${jsI18n.repPullDown}: \${pulldownVal.textContent}\\n\` +
          \`\${jsI18n.repTeardown}: \${teardownVal.textContent}\\n\` +
          \`--------------------------------------------------\\n\` +
          \`\${jsI18n.repKill}: \${logKillVal.textContent}\\n\` +
          \`\${jsI18n.repRecalc}: \${recalcitranceVal.textContent}\\n\` +
          \`\${jsI18n.repPullStatus}: \${pulldownDangerVal.textContent}\\n\` +
          \`\${jsI18n.repHarbor}: \${harborVal.textContent}\\n\` +
          \`\${jsI18n.repFda}: \${complianceVal.textContent}\\n\` +
          \`\${jsI18n.repRisk}: \${riskBadge.textContent.trim()}\\n\` +
          \`--------------------------------------------------\\n\` +
          \`\${jsI18n.repStd}\\n\` +
          \`URL: \${toolUrl}\`;`
);

fs.writeFileSync(compPath, src, 'utf8');
console.log('✅ Successfully upgraded CommercialSoftServeListeriaModeler.astro');
