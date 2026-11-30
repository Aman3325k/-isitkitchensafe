'use strict';
/**
 * Upgrade CommercialSteamTableSporeModeler.astro to full elevated consumer tool standards:
 * - Complete 5-language Dict UI strings (including all initial defaults, SVG captions, delta labels, and C. perfringens row)
 * - ITEM_I18N (5 languages: en, es, pt, zh-cn, ja) for all 4 data arrays + comparative table
 * - JS_STATUS_I18N (5 languages: en, es, pt, zh-cn, ja) for all dynamic calculations, SVG tags & audit report
 * - localizedData object preserving raw IDs and numeric model parameters
 * - Related Hot-Holding, Cooling & Pathogen Safety Tools cross-link strip (5 languages)
 * - Clean <script is:inline define:vars={{ modelData: localizedData, dict: d, jsI18n, toolUrl }}>
 */
const fs = require('fs');
const path = require('path');

const compPath = path.join(__dirname, '../src/components/CommercialSteamTableSporeModeler.astro');
let src = fs.readFileSync(compPath, 'utf8');

// 1. Expand Dict interface with complete UI / SVG / default keys
const NEW_DICT_INTERFACE_TAIL = `  copyReportBtn: string;
  copiedFeedback: string;
  defaultHoursVal: string;
  defaultDraftVal: string;
  defaultStatusBadge: string;
  defaultSurfaceBadge: string;
  defaultFdaMin: string;
  defaultCoreBadge: string;
  defaultWellBathLabel: string;
  defaultWellBathVal: string;
  defaultPathogenBadge: string;
  defaultPathogenThreshold: string;
  defaultCereulideBadge: string;
  defaultCereulideCutoff: string;
  defaultCpStatus: string;
  defaultDeltaVal: string;
  deltaScale0: string;
  deltaScaleMid: string;
  deltaScaleHigh: string;
  defaultClinicalText: string;
  defaultActionText: string;
  svgTitle: string;
  svgAirLayerPre: string;
  svgHousing: string;
  svgWaterText: string;
  svgSurfaceTag: string;
  svgCoreTag: string;
  svgBaseTag: string;
  defaultFdaStatus: string;
}`;

if (!src.includes('defaultStatusBadge: string;')) {
  src = src.replace(
    /  copyReportBtn: string;\r?\n  copiedFeedback: string;\r?\n\}/,
    NEW_DICT_INTERFACE_TAIL
  );

  const EXTRA_DICT = {
    en: `    defaultHoursVal: "2.0 hours",
    defaultDraftVal: "22°C (71.6°F)",
    defaultStatusBadge: "FDA 3-501.16 COMPLIANT (>135°F / 57.2°C)",
    defaultSurfaceBadge: "Above 135°F Safe Line (162.3°F)",
    defaultFdaMin: "FDA Minimum: 57.2°C (135°F)",
    defaultCoreBadge: "Hot-Holding Passivated (167.5°F)",
    defaultWellBathLabel: "Well Bath Temp:",
    defaultWellBathVal: "80°C (176°F)",
    defaultPathogenBadge: "Basal Dormant Spore Count",
    defaultPathogenThreshold: "Toxic Growth Threshold: >100,000 CFU/g",
    defaultCereulideBadge: "Zero Toxin Detected (Safe)",
    defaultCereulideCutoff: "Toxic Emetic Cutoff: >8.0 ng/g",
    defaultCpStatus: "Dormant (Anaerobic Multiplication Halted >57.2°C)",
    defaultDeltaVal: "Δ 5.1°C (Base 78°C → Surface 72.4°C)",
    deltaScale0: "0°C (Uniform Isothermal)",
    deltaScaleMid: "10°C (Moderate Boundary Cooling)",
    deltaScaleHigh: "25°C+ (Extreme Danger Zone Stratification)",
    defaultClinicalText: "At temperatures strictly maintained above 57.2°C (135°F), Bacillus cereus and Clostridium perfringens endospores remain dormant. Zero vegetative growth or pre-formed toxin synthesis occurs. Food is safe for immediate public service.",
    defaultActionText: "Maintain current operating procedures. Keep water well filled with 80°C hot water, keep covered during non-peak intervals, and stir every 30 minutes to homogenize boundary layer temperatures.",
    svgTitle: "Steam Table Pan Cross-Section & Thermal Stratification Model",
    svgAirLayerPre: "Ambient Air Layer (Evaporative Boundary Loss) • ",
    svgHousing: "Stainless Table Housing",
    svgWaterText: "Wet Water Bath • 80°C (Convective Condensing Steam)",
    svgSurfaceTag: "Surface Layer: 72.4°C",
    svgCoreTag: "Core Food: 75.3°C",
    svgBaseTag: "Pan Base: 77.5°C",
    defaultFdaStatus: "COMPLIANT (>135°F)"`,
    es: `    defaultHoursVal: "2.0 horas",
    defaultDraftVal: "22°C (71.6°F)",
    defaultStatusBadge: "CONFORME FDA 3-501.16 (>57,2°C / 135°F)",
    defaultSurfaceBadge: "Sobre Límite Seguro 57,2°C (162,3°F)",
    defaultFdaMin: "Mínimo FDA: 57,2°C (135°F)",
    defaultCoreBadge: "Mantenimiento Térmico Seguro (167,5°F)",
    defaultWellBathLabel: "Temp. Baño de Agua:",
    defaultWellBathVal: "80°C (176°F)",
    defaultPathogenBadge: "Carga Basal de Esporas Latentes",
    defaultPathogenThreshold: "Umbral Tóxico: >100.000 UFC/g",
    defaultCereulideBadge: "Cero Toxina Detectada (Seguro)",
    defaultCereulideCutoff: "Corte Emético Tóxico: >8,0 ng/g",
    defaultCpStatus: "Latente (Multiplicación Anaerobia Detenida >57,2°C)",
    defaultDeltaVal: "Δ 5,1°C (Base 78°C → Superficie 72,4°C)",
    deltaScale0: "0°C (Isotérmico Uniforme)",
    deltaScaleMid: "10°C (Enfriamiento Superficial Moderado)",
    deltaScaleHigh: "25°C+ (Estratificación Crítica en Zona de Peligro)",
    defaultClinicalText: "A temperaturas mantenidas estrictamente sobre 57,2°C (135°F), las endosporas de Bacillus cereus y Clostridium perfringens permanecen inactivas. No hay crecimiento vegetativo ni síntesis de toxinas. El alimento es seguro.",
    defaultActionText: "Mantenga los procedimientos actuales. Conserve el pozo lleno con agua a 80°C, cubra la cubeta fuera de picos de demanda y remueva cada 30 minutos para homogeneizar la capa superficial.",
    svgTitle: "Sección Transversal de Cubeta y Modelo de Estratificación Térmica",
    svgAirLayerPre: "Aire Ambiente (Pérdida Evaporativa Superficial) • ",
    svgHousing: "Carcasa de Acero Inoxidable",
    svgWaterText: "Baño de Agua Caliente • 80°C (Vapor Condensante Convectivo)",
    svgSurfaceTag: "Superficie: 72,4°C",
    svgCoreTag: "Núcleo: 75,3°C",
    svgBaseTag: "Base Cubeta: 77,5°C",
    defaultFdaStatus: "CONFORME (>57,2°C)"`,
    pt: `    defaultHoursVal: "2.0 horas",
    defaultDraftVal: "22°C (71.6°F)",
    defaultStatusBadge: "CONFORME FDA 3-501.16 (>57,2°C / 135°F)",
    defaultSurfaceBadge: "Acima do Limite Seguro 57,2°C (162,3°F)",
    defaultFdaMin: "Mínimo FDA: 57,2°C (135°F)",
    defaultCoreBadge: "Manutenção Térmica Segura (167,5°F)",
    defaultWellBathLabel: "Temp. Banho de Água:",
    defaultWellBathVal: "80°C (176°F)",
    defaultPathogenBadge: "Contagem Basal de Esporos Dormentes",
    defaultPathogenThreshold: "Limiar Tóxico: >100.000 UFC/g",
    defaultCereulideBadge: "Zero Toxina Detectada (Seguro)",
    defaultCereulideCutoff: "Corte Emético Tóxico: >8,0 ng/g",
    defaultCpStatus: "Dormente (Multiplicação Anaeróbia Bloqueada >57,2°C)",
    defaultDeltaVal: "Δ 5,1°C (Base 78°C → Superfície 72,4°C)",
    deltaScale0: "0°C (Isotérmico Uniforme)",
    deltaScaleMid: "10°C (Resfriamento Superficial Moderado)",
    deltaScaleHigh: "25°C+ (Estratificação Crítica na Zona de Risco)",
    defaultClinicalText: "Em temperaturas estritamente mantidas acima de 57,2°C (135°F), os endósporos de Bacillus cereus e Clostridium perfringens permanecem dormentes. Não há multiplicação vegetativa nem síntese de toxinas.",
    defaultActionText: "Mantenha os procedimentos operacionais atuais. Conserve o poço abastecido com água a 80°C, mantenha tampado fora dos horários de pico e mexa a cada 30 minutos para uniformizar a superfície.",
    svgTitle: "Corte Transversal da Cuba e Modelo de Estratificação Térmica",
    svgAirLayerPre: "Ar Ambiente (Perda Evaporativa Superficial) • ",
    svgHousing: "Estrutura de Aço Inoxidável",
    svgWaterText: "Banho de Água Quente • 80°C (Vapor Condensante Convectivo)",
    svgSurfaceTag: "Superfície: 72,4°C",
    svgCoreTag: "Núcleo: 75,3°C",
    svgBaseTag: "Fundo da Cuba: 77,5°C",
    defaultFdaStatus: "CONFORME (>57,2°C)"`,
    'zh-cn': `    defaultHoursVal: "2.0 小时",
    defaultDraftVal: "22°C (71.6°F)",
    defaultStatusBadge: "符合 FDA 3-501.16 合规标准 (>57.2°C / 135°F)",
    defaultSurfaceBadge: "高于 57.2°C 安全警戒线 (162.3°F)",
    defaultFdaMin: "FDA 最低法定限值：57.2°C (135°F)",
    defaultCoreBadge: "热保温有效抑菌区 (167.5°F)",
    defaultWellBathLabel: "水槽浴温：",
    defaultWellBathVal: "80°C (176°F)",
    defaultPathogenBadge: "基底休眠芽孢本底计数",
    defaultPathogenThreshold: "致病产毒临界阈值：>100,000 CFU/g",
    defaultCereulideBadge: "未检出催吐毒素（安全）",
    defaultCereulideCutoff: "催吐毒理阈值：>8.0 ng/g",
    defaultCpStatus: "休眠受控（>57.2°C 厌氧增殖完全抑制）",
    defaultDeltaVal: "Δ 5.1°C（盆底 78°C → 表层 72.4°C）",
    deltaScale0: "0°C（均匀等温场）",
    deltaScaleMid: "10°C（中度边界蒸发降温）",
    deltaScaleHigh: "25°C+（极度危险温区热分层）",
    defaultClinicalText: "在温度严格保持于 57.2°C (135°F) 以上时，蜡样芽孢杆菌与产气荚膜梭菌内生芽孢维持休眠状态，无繁殖体增殖亦无预形成毒素合成，食物可安全供餐。",
    defaultActionText: "保持现行操作规范：维持加热水槽 80°C 足量热水浴，非取餐高峰期保持加盖密闭，并每 30 分钟翻拌一次以消除表层冷点。",
    svgTitle: "保温餐台份数盆横截面与垂直热分层模型",
    svgAirLayerPre: "室内空气层（表面蒸发潜热散失） • ",
    svgHousing: "不锈钢保温餐台外壳",
    svgWaterText: "湿式热水浴 • 80°C（蒸汽冷凝对流传热）",
    svgSurfaceTag: "表层食物：72.4°C",
    svgCoreTag: "中心层：75.3°C",
    svgBaseTag: "盆底：77.5°C",
    defaultFdaStatus: "合规 (>57.2°C)"`,
    ja: `    defaultHoursVal: "2.0 時間",
    defaultDraftVal: "22°C (71.6°F)",
    defaultStatusBadge: "FDA 3-501.16 適合 (>57.2°C / 135°F)",
    defaultSurfaceBadge: "安全基準 57.2°C 以上 (162.3°F)",
    defaultFdaMin: "FDA最低規定値：57.2°C (135°F)",
    defaultCoreBadge: "温蔵殺菌・発芽抑制域 (167.5°F)",
    defaultWellBathLabel: "湯煎水温：",
    defaultWellBathVal: "80°C (176°F)",
    defaultPathogenBadge: "基底休眠芽胞カウント",
    defaultPathogenThreshold: "毒素産生警戒域：>100,000 CFU/g",
    defaultCereulideBadge: "セレウリド毒素不検出（安全）",
    defaultCereulideCutoff: "嘔吐中毒閾値：>8.0 ng/g",
    defaultCpStatus: "休眠抑制中（57.2°C超で嫌気増殖停止）",
    defaultDeltaVal: "Δ 5.1°C（底部 78°C → 表層 72.4°C）",
    deltaScale0: "0°C（均一等温分布）",
    deltaScaleMid: "10°C（中程度の表層気化冷却）",
    deltaScaleHigh: "25°C+（危険温度帯への極端な成層化）",
    defaultClinicalText: "温度が57.2°C（135°F）以上に厳格に維持されている場合、セレウス菌およびウェルシュ菌の芽胞は休眠状態を保ち、栄養型増殖や事前毒素生成は発生しません。安全に提供可能です。",
    defaultActionText: "現行の衛生手順を維持してください。温水槽を80°Cの十分な湯量に保ち、非提供時は密閉フタを閉じ、30分毎に底から攪拌して表層温度を均一化してください。",
    svgTitle: "ホテルパン断面図＆垂直温度成層モデル",
    svgAirLayerPre: "室内空気層（表面気化熱損失） • ",
    svgHousing: "ステンレス保温台ハウジング",
    svgWaterText: "湯煎ウォーターバス • 80°C（凝縮蒸気対流伝熱）",
    svgSurfaceTag: "表層：72.4°C",
    svgCoreTag: "中心部：75.3°C",
    svgBaseTag: "パン底部：77.5°C",
    defaultFdaStatus: "適合 (>57.2°C)"`
  };

  src = src.replace(
    /    copiedFeedback: "Microbiological Spore Audit Report Copied to Clipboard!"\r?\n  \},/,
    `    copiedFeedback: "Microbiological Spore Audit Report Copied to Clipboard!",\n${EXTRA_DICT.en}\n  },`
  );
  src = src.replace(
    /    copiedFeedback: "¡Informe de Auditoría Copiado al Portapapeles!"\r?\n  \},/,
    `    copiedFeedback: "¡Informe de Auditoría Copiado al Portapapeles!",\n${EXTRA_DICT.es}\n  },`
  );
  src = src.replace(
    /    copiedFeedback: "Relatório de Auditoria Copiado para a Área de Transferência!"\r?\n  \},/,
    `    copiedFeedback: "Relatório de Auditoria Copiado para a Área de Transferência!",\n${EXTRA_DICT.pt}\n  },`
  );
  src = src.replace(
    /    copiedFeedback: "保温餐台微生物诊断报告已成功复制至剪贴板！"\r?\n  \},/,
    `    copiedFeedback: "保温餐台微生物诊断报告已成功复制至剪贴板！",\n${EXTRA_DICT['zh-cn']}\n  },`
  );
  src = src.replace(
    /    copiedFeedback: "微生物学芽胞診断レポートをクリップボードにコピーしました！"\r?\n  \}/,
    `    copiedFeedback: "微生物学芽胞診断レポートをクリップボードにコピーしました！",\n${EXTRA_DICT.ja}\n  }`
  );
}

// 2. Add ITEM_I18N, JS_STATUS_I18N, and localizedData setup
const I18N_DATA_BLOCKS = `
const ITEM_I18N: Record<SupportedLanguage, {
  holdingPanArchitectures: Record<string, { name: string; category: string }>;
  foodMatrixProfiles: Record<string, { name: string; category: string; targetPathogen: string; toxinType: string }>;
  waterWellOperationalStates: Record<string, { name: string; category: string; waterLevelStatus: string }>;
  panCoverageAndStirringProtocols: Record<string, { name: string }>;
}> = {
  en: {
    holdingPanArchitectures: {
      "hotel-pan-deep-6inch": { name: "Deep Full-Size Hotel Pan (6-inch / 150mm Depth)", category: "High-Capacity Bulk Storage" },
      "hotel-pan-standard-4inch": { name: "Standard Full-Size Hotel Pan (4-inch / 100mm Depth)", category: "Commercial Cafeteria Standard" },
      "hotel-pan-shallow-2inch": { name: "Shallow Hotel Pan (2.5-inch / 65mm Depth)", category: "Rapid Thermal Transfer (FDA Best Practice)" },
      "round-soup-tureen-bainmarie": { name: "Round Bain-Marie Soup Inset / Tureen (11-Quart / 10.5L)", category: "Liquid Convective Well" }
    },
    foodMatrixProfiles: {
      "starchy-rice-pasta": {
        name: "Cooked White Rice / Fried Rice / Cooked Pasta (Bacillus cereus Emetic Host)",
        category: "Starch & Carbohydrate Matrix",
        targetPathogen: "Bacillus cereus (Emetic & Diarrheal)",
        toxinType: "Cereulide (Emetic Ring Depsipeptide - Heat Stable at 121°C)"
      },
      "thick-meat-gravy-chili": {
        name: "Dense Beef Chili / Brown Meat Gravy / Stew (C. perfringens Host)",
        category: "High-Protein Anaerobic Matrix",
        targetPathogen: "Clostridium perfringens",
        toxinType: "Enterotoxin CPE (Pore-Forming Cytotoxin Released During Intestinal Sporulation)"
      },
      "vegetable-soup-broth": {
        name: "Clear Chicken Broth / Minestrone / Vegetable Consommé",
        category: "Low-Viscosity Aqueous Matrix",
        targetPathogen: "Bacillus cereus (Diarrheal Enterotoxin)",
        toxinType: "Enterotoxins Hbl, Nhe & CytK (Heat-Labile Protein Enterotoxins)"
      },
      "mashed-potatoes-puree": {
        name: "Mashed Potatoes / Refried Beans / Thick Chowder Puree",
        category: "Ultra-High Viscosity Non-Newtonian Matrix",
        targetPathogen: "Bacillus cereus & Clostridium perfringens",
        toxinType: "Dual Sporeformer Hazard (Cereulide & C. perfringens CPE)"
      }
    },
    waterWellOperationalStates: {
      "wet-well-optimal": {
        name: "Wet Water Bath at 78°C–82°C (172°F–180°F) - NSF/FDA Standard",
        category: "Thermostatic Water Submersion",
        waterLevelStatus: "Full Water Well (Water directly contacts pan bottom & lower sides)"
      },
      "wet-well-low-temp": {
        name: "Underheated Water Bath at 58°C–62°C (136°F–144°F) - Marginally Compliant",
        category: "Marginal Holding Well",
        waterLevelStatus: "Adequate Water Level but Weak or Low Dial Setting"
      },
      "dry-well-unfilled": {
        name: "Dry Well Operation (Run Accidentally or Intentionally Without Water)",
        category: "Radiant Air Abuse",
        waterLevelStatus: "Completely Dry Well (Air-gap radiant heating only)"
      }
    },
    panCoverageAndStirringProtocols: {
      "covered-stirred-frequent": { name: "Fitted Cover + Stirred Every 30 Minutes (FDA Gold Standard)" },
      "covered-unstirred": { name: "Fitted Cover + Unstirred Buffet Service" },
      "uncovered-stirred": { name: "Uncovered Open Display + Stirred Every 30 Minutes" },
      "uncovered-unstirred-neglected": { name: "Uncovered Open Display + Unstirred (High-Risk Buffet Abuse)" }
    }
  },
  es: {
    holdingPanArchitectures: {
      "hotel-pan-deep-6inch": { name: "Cubeta Gastronorm Profunda 1/1 (150 mm / 6 Pulgadas)", category: "Almacenamiento Masivo de Alto Volumen" },
      "hotel-pan-standard-4inch": { name: "Cubeta Gastronorm Estándar 1/1 (100 mm / 4 Pulgadas)", category: "Estándar de Comedor y Bufé" },
      "hotel-pan-shallow-2inch": { name: "Cubeta Gastronorm Poco Profunda (65 mm / 2,5 Pulgadas)", category: "Transferencia Térmica Rápida (Norma FDA)" },
      "round-soup-tureen-bainmarie": { name: "Sopera Cilíndrica Baño María (10,5 L / 11 Cuartos)", category: "Pozo Convectivo para Líquidos" }
    },
    foodMatrixProfiles: {
      "starchy-rice-pasta": {
        name: "Arroz Blanco Cocido / Arroz Frito / Pasta (Huésped Emético de B. cereus)",
        category: "Matriz Rica en Almidón y Carbohidratos",
        targetPathogen: "Bacillus cereus (Emético y Diarreico)",
        toxinType: "Cereulida (Depsipéptido Cíclico Emético - Estable a 121°C)"
      },
      "thick-meat-gravy-chili": {
        name: "Chili con Carne Denso / Salsa de Carne / Estofado (Huésped de C. perfringens)",
        category: "Matriz Anaerobia Rica en Proteínas",
        targetPathogen: "Clostridium perfringens",
        toxinType: "Enterotoxina CPE (Citotoxina Formadora de Poros en Intestino)"
      },
      "vegetable-soup-broth": {
        name: "Caldo Claro de Pollo / Sopa Minestrone / Consomé",
        category: "Matriz Acuosa de Baja Viscosidad",
        targetPathogen: "Bacillus cereus (Enterotoxina Diarreica)",
        toxinType: "Enterotoxinas Hbl, Nhe y CytK (Proteínas Termolábiles)"
      },
      "mashed-potatoes-puree": {
        name: "Puré de Patatas / Frijoles Refritos / Crema Espesa",
        category: "Matriz No Newtoniana Ultra Viscosa",
        targetPathogen: "Bacillus cereus y Clostridium perfringens",
        toxinType: "Doble Peligro de Esporas (Cereulida y CPE de C. perfringens)"
      }
    },
    waterWellOperationalStates: {
      "wet-well-optimal": {
        name: "Baño de Agua Húmedo a 78°C–82°C (172°F–180°F) - Estándar NSF/FDA",
        category: "Inmersión Termostática en Agua",
        waterLevelStatus: "Pozo Lleno (Agua y vapor en contacto directo con la cubeta)"
      },
      "wet-well-low-temp": {
        name: "Baño de Agua Subcalentado a 58°C–62°C (136°F–144°F) - Límite Marginal",
        category: "Pozo de Mantenimiento Marginal",
        waterLevelStatus: "Nivel de Agua Adecuado pero Termostato Bajo"
      },
      "dry-well-unfilled": {
        name: "Operación en Pozo Seco (Uso Sin Agua por Error u Omisión)",
        category: "Abuso por Aire Radiante",
        waterLevelStatus: "Pozo Totalmente Seco (Solo aire radiante aislante)"
      }
    },
    panCoverageAndStirringProtocols: {
      "covered-stirred-frequent": { name: "Tapa Ajustada + Removido Cada 30 Minutos (Estándar de Oro FDA)" },
      "covered-unstirred": { name: "Tapa Ajustada + Sin Remover en Bufé" },
      "uncovered-stirred": { name: "Exposición Abierta Sin Tapa + Removido Cada 30 Minutos" },
      "uncovered-unstirred-neglected": { name: "Exposición Abierta Sin Tapa + Sin Remover (Abuso de Alto Riesgo)" }
    }
  },
  pt: {
    holdingPanArchitectures: {
      "hotel-pan-deep-6inch": { name: "Cuba Gastronorm Funda 1/1 (150 mm / 6 Polegadas)", category: "Armazenamento em Massa de Alta Capacidade" },
      "hotel-pan-standard-4inch": { name: "Cuba Gastronorm Padrão 1/1 (100 mm / 4 Polegadas)", category: "Padrão de Refeitório e Bufê" },
      "hotel-pan-shallow-2inch": { name: "Cuba Gastronorm Rasa (65 mm / 2,5 Polegadas)", category: "Transferência Térmica Rápida (Padrão FDA)" },
      "round-soup-tureen-bainmarie": { name: "Tureen / Caldeirão Redondo Banho-Maria (10,5 L)", category: "Poço Convectivo para Líquidos" }
    },
    foodMatrixProfiles: {
      "starchy-rice-pasta": {
        name: "Arroz Branco Cozido / Arroz Frito / Massa (Hospedeiro Emético B. cereus)",
        category: "Matriz Rica em Amido e Carboidratos",
        targetPathogen: "Bacillus cereus (Emético e Diarreico)",
        toxinType: "Cereulida (Depsipeptídeo Cíclico Emético - Termoestável a 121°C)"
      },
      "thick-meat-gravy-chili": {
        name: "Ensopado Denso de Carne / Chili / Molho Pardo (Hospedeiro C. perfringens)",
        category: "Matriz Anaeróbia Rica em Proteínas",
        targetPathogen: "Clostridium perfringens",
        toxinType: "Enterotoxina CPE (Citotoxina Formadora de Poros no Intestino)"
      },
      "vegetable-soup-broth": {
        name: "Caldo Claro de Frango / Minestrone / Consommé",
        category: "Matriz Aquosa de Baixa Viscosidade",
        targetPathogen: "Bacillus cereus (Enterotoxina Diarreica)",
        toxinType: "Enterotoxinas Hbl, Nhe e CytK (Proteínas Termolábeis)"
      },
      "mashed-potatoes-puree": {
        name: "Purê de Batatas / Feijão Refogado / Creme Espesso",
        category: "Matriz Não-Newtoniana Ultraviscosa",
        targetPathogen: "Bacillus cereus e Clostridium perfringens",
        toxinType: "Duplo Risco de Esporulados (Cereulida e CPE de C. perfringens)"
      }
    },
    waterWellOperationalStates: {
      "wet-well-optimal": {
        name: "Banho de Água Quente a 78°C–82°C (172°F–180°F) - Padrão NSF/FDA",
        category: "Imersão Termostática em Água",
        waterLevelStatus: "Poço Cheio (Água e vapor em contato direto com a cuba)"
      },
      "wet-well-low-temp": {
        name: "Banho de Água Subaquecido a 58°C–62°C (136°F–144°F) - Marginal",
        category: "Poço de Manutenção Marginal",
        waterLevelStatus: "Nível Adequado, porém Termostato Baixo"
      },
      "dry-well-unfilled": {
        name: "Operação a Seco (Ligado Sem Água por Erro ou Omissão)",
        category: "Abuso por Ar Radiante",
        waterLevelStatus: "Poço Totalmente Seco (Apenas ar radiante isolante)"
      }
    },
    panCoverageAndStirringProtocols: {
      "covered-stirred-frequent": { name: "Tampa Ajustada + Mexido a Cada 30 Minutos (Padrão Ouro FDA)" },
      "covered-unstirred": { name: "Tampa Ajustada + Sem Mexer no Bufê" },
      "uncovered-stirred": { name: "Exposição Aberta Sem Tampa + Mexido a Cada 30 Minutos" },
      "uncovered-unstirred-neglected": { name: "Exposição Aberta Sem Tampa + Sem Mexer (Abuso de Alto Risco)" }
    }
  },
  'zh-cn': {
    holdingPanArchitectures: {
      "hotel-pan-deep-6inch": { name: "深型全尺寸不锈钢份数盆 (6英寸 / 150 mm 深度)", category: "大容量深层存储型" },
      "hotel-pan-standard-4inch": { name: "标准全尺寸不锈钢份数盆 (4英寸 / 100 mm 深度)", category: "商用食堂与自助餐通用标准" },
      "hotel-pan-shallow-2inch": { name: "浅型快速导热份数盆 (2.5英寸 / 65 mm 深度)", category: "快速热传导型（FDA 推荐规范）" },
      "round-soup-tureen-bainmarie": { name: "圆形水浴汤桶 / 法式保温汤盅 (11夸脱 / 10.5 L)", category: "液体自然对流保温槽" }
    },
    foodMatrixProfiles: {
      "starchy-rice-pasta": {
        name: "熟白米饭 / 炒饭 / 意面主食（蜡样芽孢杆菌呕吐毒素高发基质）",
        category: "淀粉与高碳水化合物基质",
        targetPathogen: "蜡样芽孢杆菌（呕吐型与腹泻型）",
        toxinType: "催吐毒素 Cereulide（环状缩酚酸肽，121°C 耐热不灭活）"
      },
      "thick-meat-gravy-chili": {
        name: "浓稠牛肉辣肉酱 / 褐肉汁 / 炖肉（产气荚膜梭菌高发基质）",
        category: "高蛋白低氧厌氧基质",
        targetPathogen: "产气荚膜梭菌 (Clostridium perfringens)",
        toxinType: "肠毒素 CPE（人体小肠内芽孢形成时释放的成孔细胞毒素）"
      },
      "vegetable-soup-broth": {
        name: "清炖鸡汤 / 意式蔬菜清汤 / 高汤",
        category: "低粘度水性流体基质",
        targetPathogen: "蜡样芽孢杆菌（腹泻型肠毒素）",
        toxinType: "热敏性蛋白肠毒素 Hbl、Nhe 与 CytK"
      },
      "mashed-potatoes-puree": {
        name: "土豆泥 / 墨西哥豆泥 / 浓稠海鲜浓汤",
        category: "超高粘度非牛顿流体基质",
        targetPathogen: "蜡样芽孢杆菌与产气荚膜梭菌双风险",
        toxinType: "双重产芽孢致病风险（Cereulide + CPE 肠毒素）"
      }
    },
    waterWellOperationalStates: {
      "wet-well-optimal": {
        name: "78°C–82°C (172°F–180°F) 标准湿式水浴 — NSF/FDA 合规工况",
        category: "恒温湿式水浴传热",
        waterLevelStatus: "注水充盈（热水蒸汽直接紧密加热份数盆底壁）"
      },
      "wet-well-low-temp": {
        name: "58°C–62°C (136°F–144°F) 弱热边缘水浴 — 温度偏低临界",
        category: "临界偏低保温水槽",
        waterLevelStatus: "水量充足但温控器设定偏低"
      },
      "dry-well-unfilled": {
        name: "干烧无水运行（误操作未加水导致干烤）",
        category: "空气辐射干烧违规工况",
        waterLevelStatus: "水槽完全干涸（仅靠空气间隙低效辐射导热）"
      }
    },
    panCoverageAndStirringProtocols: {
      "covered-stirred-frequent": { name: "密闭不锈钢盖 + 每 30 分钟翻拌（FDA 黄金合规准则）" },
      "covered-unstirred": { name: "密闭不锈钢盖 + 自助陈列静置未翻拌" },
      "uncovered-stirred": { name: "敞口开放陈列 + 每 30 分钟翻拌一次" },
      "uncovered-unstirred-neglected": { name: "敞口开放陈列 + 从未翻拌（高危温控失范）" }
    }
  },
  ja: {
    holdingPanArchitectures: {
      "hotel-pan-deep-6inch": { name: "深型フルサイズホテルパン（6インチ / 150 mm 深さ）", category: "大容量バルク保温仕様" },
      "hotel-pan-standard-4inch": { name: "標準フルサイズホテルパン（4インチ / 100 mm 深さ）", category: "給食・バイキング標準仕様" },
      "hotel-pan-shallow-2inch": { name: "浅型ホテルパン（2.5インチ / 65 mm 深さ）", category: "急速熱伝導仕様（FDA推奨規格）" },
      "round-soup-tureen-bainmarie": { name: "丸型バンマリー・スープチューリン（11クォート / 10.5 L）", category: "液体自然対流インセット" }
    },
    foodMatrixProfiles: {
      "starchy-rice-pasta": {
        name: "炊飯白米 / チャーハン / パスタ（セレウス菌嘔吐毒宿主）",
        category: "デンプン・炭水化物基質",
        targetPathogen: "セレウス菌（嘔吐型・下痢型）",
        toxinType: "セレウリド（環状デプシペプチド・121°C耐熱性嘔吐毒）"
      },
      "thick-meat-gravy-chili": {
        name: "濃厚ビーフチリ / デミグラス / シチュー（ウェルシュ菌宿主）",
        category: "高タンパク嫌気性基質",
        targetPathogen: "ウェルシュ菌 (Clostridium perfringens)",
        toxinType: "エンテロトキシン CPE（小腸内芽胞形成時に放出される毒素）"
      },
      "vegetable-soup-broth": {
        name: "チキンコンソメ / ミネストローネ / 清湯スープ",
        category: "低粘度水性流体基質",
        targetPathogen: "セレウス菌（下痢型エンテロトキシン）",
        toxinType: "易熱性エンテロトキシン Hbl・Nhe・CytK"
      },
      "mashed-potatoes-puree": {
        name: "マッシュポテト / リフライドビーンズ / 濃厚チャウダー",
        category: "超高粘度非ニュートン流体基質",
        targetPathogen: "セレウス菌＆ウェルシュ菌 複合リスク",
        toxinType: "二重芽胞形成菌リスク（セレウリド＆ウェルシュ菌CPE）"
      }
    },
    waterWellOperationalStates: {
      "wet-well-optimal": {
        name: "80°C (78°C–82°C) 適正湯煎ウォーターバス — NSF/FDA基準",
        category: "サーモスタット湯煎加熱",
        waterLevelStatus: "適正水量（熱湯・蒸気がパン底部と側面に直接接触）"
      },
      "wet-well-low-temp": {
        name: "60°C (58°C–62°C) 低温湯煎バス — 限界ギリギリ設定",
        category: "低温設定ウォーマー",
        waterLevelStatus: "水量は正常だが温度ダイヤル設定が低すぎる状態"
      },
      "dry-well-unfilled": {
        name: "空焚きドライ運用（水張り忘れ・水なし稼働）",
        category: "空気輻射加熱トラブル",
        waterLevelStatus: "温水槽が完全に乾燥（空気層による低効率輻射のみ）"
      }
    },
    panCoverageAndStirringProtocols: {
      "covered-stirred-frequent": { name: "密閉フタ装着 ＋ 30分毎に攪拌（FDAゴールド基準）" },
      "covered-unstirred": { name: "密閉フタ装着 ＋ 未攪拌バイキング提供" },
      "uncovered-stirred": { name: "フタなし開放陳列 ＋ 30分毎に底から攪拌" },
      "uncovered-unstirred-neglected": { name: "フタなし開放陳列 ＋ 未攪拌放置（最高リスク違反）" }
    }
  }
};

const JS_STATUS_I18N: Record<SupportedLanguage, Record<string, string>> = {
  en: {
    hoursUnit: "hours",
    surfaceAbovePre: "Above 135°F Safe Line (",
    surfaceMarginalPre: "Marginal Drop (",
    surfaceMarginalPost: "°F) - Stir Immediately",
    surfaceCriticalPre: "CRITICAL DANGER ZONE (",
    surfaceCriticalPost: "°F < 135°F)",
    statusCompliant: "FDA 3-501.16 COMPLIANT (>135°F / 57.2°C)",
    statusWarning: "FDA 3-501.16 WARNING (Danger Zone Surface Drop)",
    statusCritical: "CRITICAL FDA VIOLATION - CONDEMN & DISCARD",
    fdaCompliant: "COMPLIANT (>135°F)",
    fdaWarning: "WARNING (Temperature Abuse)",
    fdaCritical: "CRITICAL VIOLATION - CONDEMN FOOD",
    pathogenBasal: "Basal Dormant Spores (<1,000 CFU/g)",
    pathogenBloom: "Active Vegetative Bloom (Escalating)",
    pathogenHazardous: "HAZARDOUS COLONY LOAD (>10^5 CFU/g)",
    cereulideZero: "Zero Toxin Detected (Safe)",
    cereulideSubPre: "Sub-Clinical Accumulation (",
    cereulideToxicPre: "TOXIC EMETIC THRESHOLD EXCEEDED (",
    cpDormant: "Dormant (Anaerobic Growth Halted >57.2°C)",
    cpMonitoring: "Active Anaerobic Risk Window (Stir & Re-Heat)",
    cpCritical: "HIGH ANAEROBIC PROLIFERATION (>10^5 CFU/g)",
    deltaBase: "Base",
    deltaSurface: "Surface",
    clinicalSafe: "At temperatures strictly maintained above 57.2°C (135°F), Bacillus cereus and Clostridium perfringens endospores remain dormant. Zero vegetative growth or pre-formed toxin synthesis occurs. Food is safe for immediate public service.",
    actionSafe: "Maintain current operating procedures. Keep water well filled with 80°C hot water, keep covered during non-peak intervals, and stir every 30 minutes to homogenize boundary layer temperatures.",
    clinicalCereulidePre: "CRITICAL TOXIC HAZARD: Pre-formed heat-stable Cereulide toxin detected at ",
    clinicalCereulidePost: " ng/g (>8.0 ng/g clinical threshold). Ingestion triggers severe violent emesis, mitochondrial toxicity, and acute liver stress within 30 minutes to 5 hours.",
    actionCereulide: "MANDATORY ACTION: CONDEMN AND DISCARD IMMEDIATELY. DO NOT RE-HEAT. Cereulide is a heat-stable cyclic depsipeptide that survives 121°C for 90 minutes. Re-heating kills bacteria but leaves 100% of the active emetic poison intact.",
    clinicalInfectiousPre: "ACUTE INFECTION RISK: Pathogen load has escalated to ",
    clinicalInfectiousPost: " CFU/g. If consumed, vegetative cells can sporulate in the human small intestine, synthesizing pore-forming enterotoxins causing profuse watery diarrhea and severe abdominal cramping within 8 to 16 hours.",
    actionInfectious: "Time limit exceeded under FDA Food Code § 3-501.19. Food has remained in the temperature danger zone beyond safe thresholds. Discard the pan contents and thoroughly sanitize the steam well and hotel pan.",
    clinicalMildPre: "MILD/MODERATE RISK: Surface temperature dropped to ",
    clinicalMildPost: ", initiating germination of heat-shocked spores. Early vegetative multiplication is occurring, but toxic thresholds have not yet been reached.",
    actionMild: "CORRECTIVE PROTOCOL: If elapsed holding time is under 2 hours, immediately stir the pan thoroughly, raise water well thermostat to 80°C (176°F), and fit a snug lid. Re-measure temperatures to confirm >57.2°C within 15 minutes.",
    svgSurfacePrefix: "Surface: ",
    svgCorePrefix: "Core: ",
    svgBasePrefix: "Pan Base: ",
    svgDryWell: "DRY WELL ABUSE • 95°C Radiant Air (No Water Steam)",
    svgWetWellPre: "Wet Water Bath • ",
    svgWetWellPost: "°C (Convective Condensing Steam)",
    repTitle: "[IsItKitchenSafe Steam Table Spore & Kinetics Audit Report]",
    repGenerated: "Timestamp",
    repPan: "Pan Architecture",
    repMatrix: "Food Matrix",
    repWell: "Water Well Status",
    repProtocol: "Lid & Stirring Protocol",
    repDuration: "Holding Duration",
    repDraft: "Room Draft",
    repResults: "Diagnostic Results:",
    repSurfaceTemp: "Surface Temperature",
    repCoreTemp: "Core Temperature",
    repDelta: "Thermal Stratification ΔT",
    repPathogen: "Pathogen Density",
    repCereulide: "Cereulide Emetic Toxin",
    repCp: "Clostridium perfringens Risk",
    repFda: "FDA Food Code Status",
    repAction: "Action Guidance",
    repUrl: "Tool URL"
  },
  es: {
    hoursUnit: "horas",
    surfaceAbovePre: "Sobre Límite Seguro 57,2°C (",
    surfaceMarginalPre: "Caída Marginal (",
    surfaceMarginalPost: "°F) - Remover Ya",
    surfaceCriticalPre: "ZONA DE PELIGRO CRÍTICA (",
    surfaceCriticalPost: "°F < 135°F)",
    statusCompliant: "CONFORME FDA 3-501.16 (>57,2°C / 135°F)",
    statusWarning: "AVISO FDA 3-501.16 (Caída Superficial en Zona de Peligro)",
    statusCritical: "VIOLACIÓN CRÍTICA FDA - CONDENAR Y DESECHAR",
    fdaCompliant: "CONFORME (>57,2°C)",
    fdaWarning: "ADVERTENCIA (Abuso Térmico)",
    fdaCritical: "VIOLACIÓN CRÍTICA - DESECHAR ALIMENTO",
    pathogenBasal: "Esporas Latentes Basales (<1.000 UFC/g)",
    pathogenBloom: "Brote Vegetativo Activo (En Aumento)",
    pathogenHazardous: "CARGA BACTERIANA PELIGROSA (>10^5 UFC/g)",
    cereulideZero: "Cero Toxina Detectada (Seguro)",
    cereulideSubPre: "Acumulación Subclínica (",
    cereulideToxicPre: "UMBRAL TÓXICO EMÉTICO SUPERADO (",
    cpDormant: "Latente (Crecimiento Anaerobio Detenido >57,2°C)",
    cpMonitoring: "Ventana Activa de Riesgo Anaerobio (Remover y Calentar)",
    cpCritical: "ALTA PROLIFERACIÓN ANAEROBIA (>10^5 UFC/g)",
    deltaBase: "Base",
    deltaSurface: "Superficie",
    clinicalSafe: "A temperaturas mantenidas estrictamente sobre 57,2°C (135°F), las endosporas de Bacillus cereus y Clostridium perfringens permanecen inactivas. No hay crecimiento vegetativo ni síntesis de toxinas. Alimento seguro.",
    actionSafe: "Mantenga el protocolo actual. Conserve el pozo con agua a 80°C, use tapa en pausas de servicio y remueva cada 30 minutos para homogeneizar la capa superficial.",
    clinicalCereulidePre: "PELIGRO TÓXICO CRÍTICO: Toxina cereulida termoestable detectada en ",
    clinicalCereulidePost: " ng/g (>8,0 ng/g umbral clínico). Su ingestión causa vómitos violentos, daño mitocondrial y estrés hepático agudo entre 30 min y 5 h.",
    actionCereulide: "ACCIÓN OBLIGATORIA: CONDENAR Y DESECHAR DE INMEDIATO. NO RECALENTAR. La cereulida sobrevive 90 min a 121°C; recalentar mata bacterias pero deja el 100% de la toxina activa.",
    clinicalInfectiousPre: "RIESGO DE INFECCIÓN AGUDA: La densidad patógena escaló a ",
    clinicalInfectiousPost: " UFC/g. Al consumirse, las células esporulan en el intestino delgado liberando enterotoxinas que provocan diarrea profusa y cólicos intensos en 8–16 h.",
    actionInfectious: "Límite de tiempo superado según FDA § 3-501.19. El alimento permaneció demasiado tiempo en zona de peligro. Deseche el lote y desinfecte el pozo y la cubeta.",
    clinicalMildPre: "RIESGO MODERADO: La temperatura superficial descendió a ",
    clinicalMildPost: ", iniciando la germinación de esporas activadas por calor. Multiplicación temprana sin alcanzar aún dosis tóxicas.",
    actionMild: "PROTOCOLO CORRECTIVO: Si lleva menos de 2 horas, remueva de inmediato de fondo a superficie, suba el baño de agua a 80°C y coloque tapa ajustada. Verifique >57,2°C en 15 min.",
    svgSurfacePrefix: "Superficie: ",
    svgCorePrefix: "Núcleo: ",
    svgBasePrefix: "Base Cubeta: ",
    svgDryWell: "ABUSO EN POZO SECO • 95°C Aire Radiante (Sin Vapor)",
    svgWetWellPre: "Baño de Agua • ",
    svgWetWellPost: "°C (Vapor Condensante Convectivo)",
    repTitle: "[Informe de Auditoría de Esporas y Cinética en Baño María - IsItKitchenSafe]",
    repGenerated: "Fecha/Hora",
    repPan: "Geometría de Cubeta",
    repMatrix: "Matriz Alimentaria",
    repWell: "Estado del Pozo de Agua",
    repProtocol: "Protocolo de Tapa y Agitación",
    repDuration: "Tiempo de Mantenimiento",
    repDraft: "Corriente Ambiental",
    repResults: "Resultados del Diagnóstico:",
    repSurfaceTemp: "Temperatura Superficial",
    repCoreTemp: "Temperatura Central",
    repDelta: "Estratificación Térmica ΔT",
    repPathogen: "Densidad Patógena",
    repCereulide: "Toxina Emética Cereulida",
    repCp: "Riesgo de Clostridium perfringens",
    repFda: "Estado Código FDA",
    repAction: "Guía de Acción Correctiva",
    repUrl: "URL de Herramienta"
  },
  pt: {
    hoursUnit: "horas",
    surfaceAbovePre: "Acima do Limite Seguro 57,2°C (",
    surfaceMarginalPre: "Queda Marginal (",
    surfaceMarginalPost: "°F) - Mexer Agora",
    surfaceCriticalPre: "ZONA DE PERIGO CRÍTICA (",
    surfaceCriticalPost: "°F < 135°F)",
    statusCompliant: "CONFORME FDA 3-501.16 (>57,2°C / 135°F)",
    statusWarning: "ALERTA FDA 3-501.16 (Queda Superficial na Zona de Perigo)",
    statusCritical: "VIOLAÇÃO CRÍTICA FDA - CONDENAR E DESCARTAR",
    fdaCompliant: "CONFORME (>57,2°C)",
    fdaWarning: "ALERTA (Abuso Térmico)",
    fdaCritical: "VIOLAÇÃO CRÍTICA - DESCARTAR ALIMENTO",
    pathogenBasal: "Esporos Dormentes Basais (<1.000 UFC/g)",
    pathogenBloom: "Crescimento Vegetativo Ativo (Em Alta)",
    pathogenHazardous: "CARGA BACTERIANA PERIGOSA (>10^5 UFC/g)",
    cereulideZero: "Zero Toxina Detectada (Seguro)",
    cereulideSubPre: "Acúmulo Subclínico (",
    cereulideToxicPre: "LIMIAR TÓXICO EMÉTICO EXCEDIDO (",
    cpDormant: "Dormente (Crescimento Anaeróbio Bloqueado >57,2°C)",
    cpMonitoring: "Janela Ativa de Risco Anaeróbio (Mexer e Aquecer)",
    cpCritical: "ALTA PROLIFERAÇÃO ANAERÓBIA (>10^5 UFC/g)",
    deltaBase: "Fundo",
    deltaSurface: "Superfície",
    clinicalSafe: "Em temperaturas rigorosamente mantidas acima de 57,2°C (135°F), endósporos de Bacillus cereus e Clostridium perfringens permanecem dormentes. Não há crescimento vegetativo nem toxinas pré-formadas.",
    actionSafe: "Mantenha os procedimentos atuais. Conserve o poço com água a 80°C, use tampa fora dos horários de pico e mexa a cada 30 minutos para homogeneizar a camada superior.",
    clinicalCereulidePre: "PERIGO TÓXICO CRÍTICO: Toxina cereulida termoestável detectada em ",
    clinicalCereulidePost: " ng/g (>8,0 ng/g limiar clínico). A ingestão provoca vômitos violentos, toxicidade mitocondrial e estresse hepático agudo em 30 min a 5 h.",
    actionCereulide: "AÇÃO OBRIGATÓRIA: CONDENAR E DESCARTAR IMEDIATAMENTE. NÃO REAQUEÇA. A cereulida resiste a 121°C por 90 minutos; reaquecer mata bactérias mas mantém 100% da toxina ativa.",
    clinicalInfectiousPre: "RISCO DE INFECÇÃO AGUDA: A carga patogênica subiu para ",
    clinicalInfectiousPost: " UFC/g. Ao ingerir, células esporulam no intestino delgado liberando enterotoxinas que causam diarreia aquosa intensa e cólicas em 8 a 16 horas.",
    actionInfectious: "Prazo excedido pela norma FDA § 3-501.19. O alimento ficou tempo demais na zona de perigo. Descarte todo o lote e higienize o poço e a cuba.",
    clinicalMildPre: "RISCO MODERADO: A temperatura superficial caiu para ",
    clinicalMildPost: ", iniciando a germinação de esporos ativados pelo calor. Há multiplicação inicial, mas os limiares tóxicos ainda não foram atingidos.",
    actionMild: "PROTOCOLO CORRETIVO: Se o tempo for inferior a 2 horas, mexa bem do fundo à superfície, ajuste o banho de água para 80°C e tampe firmemente. Confirme >57,2°C em 15 minutos.",
    svgSurfacePrefix: "Superfície: ",
    svgCorePrefix: "Núcleo: ",
    svgBasePrefix: "Fundo da Cuba: ",
    svgDryWell: "ABUSO EM POÇO SECO • 95°C Ar Radiante (Sem Vapor)",
    svgWetWellPre: "Banho de Água • ",
    svgWetWellPost: "°C (Vapor Condensante Convectivo)",
    repTitle: "[Relatório de Auditoria de Esporos em Balcão Térmico - IsItKitchenSafe]",
    repGenerated: "Data/Hora",
    repPan: "Geometria da Cuba",
    repMatrix: "Matriz Alimentar",
    repWell: "Estado do Poço de Água",
    repProtocol: "Protocolo de Tampa e Agitação",
    repDuration: "Duração de Manutenção",
    repDraft: "Corrente de Ar Ambiente",
    repResults: "Resultados do Diagnóstico:",
    repSurfaceTemp: "Temperatura Superficial",
    repCoreTemp: "Temperatura Central",
    repDelta: "Estratificação Térmica ΔT",
    repPathogen: "Densidade Patogênica",
    repCereulide: "Toxina Emética Cereulida",
    repCp: "Risco de Clostridium perfringens",
    repFda: "Status Código FDA",
    repAction: "Orientação Corretiva",
    repUrl: "URL da Ferramenta"
  },
  'zh-cn': {
    hoursUnit: "小时",
    surfaceAbovePre: "高于 57.2°C 安全线 (",
    surfaceMarginalPre: "边缘跌落 (",
    surfaceMarginalPost: "°F) - 请立即翻拌",
    surfaceCriticalPre: "严重危险温区 (",
    surfaceCriticalPost: "°F < 135°F)",
    statusCompliant: "符合 FDA 3-501.16 合规标准 (>57.2°C / 135°F)",
    statusWarning: "FDA 3-501.16 警告（表层跌入危险温区）",
    statusCritical: "严重违反 FDA 法规 — 必须强制销毁弃置",
    fdaCompliant: "合规 (>57.2°C)",
    fdaWarning: "警告（温控失范）",
    fdaCritical: "严重违规 — 销毁食物",
    pathogenBasal: "基底休眠芽孢本底 (<1,000 CFU/g)",
    pathogenBloom: "营养体细菌活跃增殖中（上升期）",
    pathogenHazardous: "高危菌群密度超标 (>10^5 CFU/g)",
    cereulideZero: "未检出催吐毒素（安全）",
    cereulideSubPre: "亚临床毒素累积 (",
    cereulideToxicPre: "超过催吐中毒阈值 (",
    cpDormant: "休眠受控（>57.2°C 厌氧增殖已阻断）",
    cpMonitoring: "厌氧繁殖高风险窗口（需立即翻拌升温）",
    cpCritical: "产气荚膜梭菌高危增殖 (>10^5 CFU/g)",
    deltaBase: "盆底",
    deltaSurface: "表层",
    clinicalSafe: "在严格维持 57.2°C (135°F) 以上温度时，蜡样芽孢杆菌与产气荚膜梭菌芽孢保持休眠状态。无任何营养体繁殖或催吐毒素合成，食物可安全供餐。",
    actionSafe: "保持当前操作规程：确保水槽注满 80°C 热水，非取餐间隙盖紧不锈钢盖，并每 30 分钟彻底翻拌一次以均匀温度分布。",
    clinicalCereulidePre: "极高剧毒危险：检出预形成耐热呕吐毒素 Cereulide，浓度达 ",
    clinicalCereulidePost: " ng/g（高于 8.0 ng/g 临床致病阈值）。摄入后 30 分钟至 5 小时内可引发剧烈喷射性呕吐、线粒体毒性与急性肝损伤。",
    actionCereulide: "强制处理指令：立即整盆销毁，严禁复热回锅！Cereulide 为耐高温环状缩酚酸肽，121°C 高压灭菌 90 分钟仍不失活，重新加热无法去除毒素。",
    clinicalInfectiousPre: "急性食源性感染风险：活菌密度已飙升至 ",
    clinicalInfectiousPost: " CFU/g。食用后大量菌体在人体小肠内产孢并释放成孔肠毒素，8–16 小时内引发剧烈水样腹泻与腹部绞痛。",
    actionInfectious: "已超出 FDA § 3-501.19 时间控制红线。食物在危险温区滞留过久，必须就地废弃全盆食物并彻底清洗消毒餐盘与水槽。",
    clinicalMildPre: "中轻度失控风险：表层温度已跌落至 ",
    clinicalMildPost: "，激活的芽孢已开始复苏萌发。当前正处于早期增殖阶段，但尚未累积至致病毒素阈值。",
    actionMild: "紧急纠偏方案：若总失温时长未满 2 小时，请立即上下翻拌均匀、将水槽温控调至 80°C (176°F) 并加盖密闭，15 分钟内复测确认全盆重回 >57.2°C。",
    svgSurfacePrefix: "表层：",
    svgCorePrefix: "中心：",
    svgBasePrefix: "盆底：",
    svgDryWell: "干烧违规工况 • 95°C 空气干烤（无蒸汽对流）",
    svgWetWellPre: "湿式热水浴 • ",
    svgWetWellPost: "°C（蒸汽冷凝对流传热）",
    repTitle: "[IsItKitchenSafe 商用保温餐台芽孢动力学审计报告]",
    repGenerated: "生成时间",
    repPan: "餐盆几何规格",
    repMatrix: "食物基质类型",
    repWell: "水槽运行状态",
    repProtocol: "加盖与搅拌规范",
    repDuration: "连续保温时长",
    repDraft: "环境气流风温",
    repResults: "实时诊断结果：",
    repSurfaceTemp: "表层温度",
    repCoreTemp: "中心温度",
    repDelta: "垂直热分层温差 ΔT",
    repPathogen: "致病菌群密度",
    repCereulide: "催吐毒素 Cereulide",
    repCp: "产气荚膜梭菌厌氧风险",
    repFda: "FDA 食品法典判定",
    repAction: "强制纠偏建议",
    repUrl: "工具链接"
  },
  ja: {
    hoursUnit: "時間",
    surfaceAbovePre: "安全基準 57.2°C 以上 (",
    surfaceMarginalPre: "境界温度低下 (",
    surfaceMarginalPost: "°F) - 直ちに攪拌",
    surfaceCriticalPre: "危険温度帯突入 (",
    surfaceCriticalPost: "°F < 135°F)",
    statusCompliant: "FDA 3-501.16 適合 (>57.2°C / 135°F)",
    statusWarning: "FDA 3-501.16 警告（表層温度低下）",
    statusCritical: "重大なFDA基準違反 — 直ちに廃棄処分",
    fdaCompliant: "適合 (>57.2°C)",
    fdaWarning: "警告（温度管理不備）",
    fdaCritical: "重大違反 — 食品廃棄必須",
    pathogenBasal: "基底休眠芽胞レベル (<1,000 CFU/g)",
    pathogenBloom: "栄養型細菌 急速増殖中",
    pathogenHazardous: "危険菌数レベル超過 (>10^5 CFU/g)",
    cereulideZero: "セレウリド不検出（安全）",
    cereulideSubPre: "発症閾値未満の微増 (",
    cereulideToxicPre: "嘔吐中毒閾値超過 (",
    cpDormant: "休眠抑制中（57.2°C超で嫌気増殖停止）",
    cpMonitoring: "嫌気性増殖リスク域（直ちに攪拌・加温）",
    cpCritical: "高度ウェルシュ菌増殖リスク (>10^5 CFU/g)",
    deltaBase: "底部",
    deltaSurface: "表層",
    clinicalSafe: "食品温度が57.2°C（135°F）以上に厳格維持されている間、セレウス菌・ウェルシュ菌の芽胞は休眠状態を保ちます。菌増殖も事前毒素産生も発生せず、安全に提供できます。",
    actionSafe: "現行の運用を継続してください。温水槽は80°Cの十分な湯量を保ち、非混雑時は密閉フタを閉じ、30分毎に攪拌して表層冷却を防いでください。",
    clinicalCereulidePre: "極めて重大な毒素ハザード：耐熱性嘔吐毒セレウリドが ",
    clinicalCereulidePost: " ng/g 検出されました（臨床閾値 >8.0 ng/g）。摂取後30分〜5時間で激しい嘔吐、ミトコンドリア障害、急性肝障害を引き起こします。",
    actionCereulide: "強制是正措置：直ちに全量廃棄してください。再加熱厳禁！セレウリドは121°C・90分でも分解されないため、再加熱しても毒性は100%残存します。",
    clinicalInfectiousPre: "急性食中毒感染リスク：菌数が ",
    clinicalInfectiousPost: " CFU/g に急増しました。摂取すると小腸内で芽胞形成時にエンテロトキシンを放出し、8〜16時間後に激しい水様性下痢と腹痛を起こします。",
    actionInfectious: "FDA基準 § 3-501.19 の時間制限を超過しました。危険温度帯に長時間滞留したため全量廃棄し、温水槽とホテルパンを徹底洗浄・殺菌してください。",
    clinicalMildPre: "軽度・中等度リスク：表層温度が ",
    clinicalMildPost: " まで低下し、熱ショックで活性化した芽胞の発芽が始まっています。初期増殖段階であり毒素閾値には達していません。",
    actionMild: "是正プロトコル：経過時間が2時間未満であれば、直ちに底から完全に攪拌し、温水槽を80°C（176°F）へ引き上げ、密閉フタをして15分以内に57.2°C超へ回復させてください。",
    svgSurfacePrefix: "表層：",
    svgCorePrefix: "中心：",
    svgBasePrefix: "パン底：",
    svgDryWell: "空焚き違反状態 • 95°C 輻射空気（蒸気なし）",
    svgWetWellPre: "湯煎ウォーターバス • ",
    svgWetWellPost: "°C（蒸気凝縮対流伝熱）",
    repTitle: "[IsItKitchenSafe 業務用温蔵バイキング台 芽胞動態監査レポート]",
    repGenerated: "作成日時",
    repPan: "ホテルパン仕様",
    repMatrix: "食品基質",
    repWell: "温水槽ステータス",
    repProtocol: "フタ・攪拌プロトコル",
    repDuration: "連続保温時間",
    repDraft: "周囲気流温度",
    repResults: "リアルタイム診断結果：",
    repSurfaceTemp: "食品表層温度",
    repCoreTemp: "パン中心温度",
    repDelta: "垂直温度成層勾配 ΔT",
    repPathogen: "病原細菌密度",
    repCereulide: "セレウリド嘔吐毒素",
    repCp: "ウェルシュ菌増殖リスク",
    repFda: "FDA食品衛生法判定",
    repAction: "推奨是正アクション",
    repUrl: "ツールURL"
  }
};

const itemI18n = ITEM_I18N[lang] || ITEM_I18N.en;
const jsI18n = JS_STATUS_I18N[lang] || JS_STATUS_I18N.en;

const localizedPans = modelData.holdingPanArchitectures.map((p) => ({
  ...p,
  name: itemI18n.holdingPanArchitectures[p.id]?.name || p.name,
  category: itemI18n.holdingPanArchitectures[p.id]?.category || p.category
}));

const localizedMatrices = modelData.foodMatrixProfiles.map((m) => ({
  ...m,
  name: itemI18n.foodMatrixProfiles[m.id]?.name || m.name,
  category: itemI18n.foodMatrixProfiles[m.id]?.category || m.category,
  targetPathogen: itemI18n.foodMatrixProfiles[m.id]?.targetPathogen || m.targetPathogen,
  toxinType: itemI18n.foodMatrixProfiles[m.id]?.toxinType || m.toxinType
}));

const localizedWells = modelData.waterWellOperationalStates.map((w) => ({
  ...w,
  name: itemI18n.waterWellOperationalStates[w.id]?.name || w.name,
  category: itemI18n.waterWellOperationalStates[w.id]?.category || w.category,
  waterLevelStatus: itemI18n.waterWellOperationalStates[w.id]?.waterLevelStatus || w.waterLevelStatus
}));

const localizedProtocols = modelData.panCoverageAndStirringProtocols.map((pr) => ({
  ...pr,
  name: itemI18n.panCoverageAndStirringProtocols[pr.id]?.name || pr.name
}));

const localizedData = {
  ...modelData,
  holdingPanArchitectures: localizedPans,
  foodMatrixProfiles: localizedMatrices,
  waterWellOperationalStates: localizedWells,
  panCoverageAndStirringProtocols: localizedProtocols
};

const localePrefix = lang === 'en' ? '' : \`/\${lang}\`;
const toolUrl = \`https://isitkitchensafe.com\${localePrefix}/tools/commercial-steam-table-spore-modeler/\`;
`;

if (!src.includes('const ITEM_I18N')) {
  src = src.replace(
    /const d = DICTIONARY\[lang\] \|\| DICTIONARY\.en;/,
    `${I18N_DATA_BLOCKS}\nconst d = DICTIONARY[lang] || DICTIONARY.en;`
  );
}

// 3. Replace modelData loops in template with localizedData + replace all hardcoded English defaults
src = src.replace(/\{modelData\.holdingPanArchitectures\.map/g, '{localizedData.holdingPanArchitectures.map');
src = src.replace(/\{modelData\.foodMatrixProfiles\.map/g, '{localizedData.foodMatrixProfiles.map');
src = src.replace(/\{modelData\.waterWellOperationalStates\.map/g, '{localizedData.waterWellOperationalStates.map');
src = src.replace(/\{modelData\.panCoverageAndStirringProtocols\.map/g, '{localizedData.panCoverageAndStirringProtocols.map');

// Replace hardcoded default UI values ONLY in the HTML template (after closing --- frontmatter)
const fmEnd = src.indexOf('\n---', 4);
if (fmEnd === -1) throw new Error('Frontmatter closing delimiter not found');
let frontmatterPart = src.slice(0, fmEnd + 4);
let templatePart = src.slice(fmEnd + 4);

const templateReplacements = [
  [/\b2\.0 hours\b/g, '{d.defaultHoursVal}'],
  [/22°C \(71\.6°F\)/g, '{d.defaultDraftVal}'],
  ['<span id="surface-temp-val">61.4</span>', '<span id="surface-temp-val">72.4</span>'],
  ['<span id="core-temp-val">71.0</span>', '<span id="core-temp-val">75.3</span>'],
  ['FDA 3-501.16 COMPLIANT (&gt;135°F / 57.2°C)', '{d.defaultStatusBadge}'],
  ['Above 135°F Safe Line (142.5°F)', '{d.defaultSurfaceBadge}'],
  ['FDA Minimum: 57.2°C (135°F)', '{d.defaultFdaMin}'],
  ['Hot-Holding Passivated (159.8°F)', '{d.defaultCoreBadge}'],
  ['Well Bath Temp: <span id="well-bath-text">80°C (176°F)</span>', '{d.defaultWellBathLabel} <span id="well-bath-text">{d.defaultWellBathVal}</span>'],
  ['Basal Dormant Spore Count', '{d.defaultPathogenBadge}'],
  ['Toxic Growth Threshold: &gt;100,000 CFU/g', '{d.defaultPathogenThreshold}'],
  ['Zero Toxin Detected (Safe)', '{d.defaultCereulideBadge}'],
  ['Toxic Emetic Cutoff: &gt;8.0 ng/g', '{d.defaultCereulideCutoff}'],
  ['Δ 9.6°C (Base 71°C &rarr; Surface 61.4°C)', '{d.defaultDeltaVal}'],
  ['<span>0°C (Uniform Isothermal)</span>', '<span>{d.deltaScale0}</span>'],
  ['<span>10°C (Moderate Boundary Cooling)</span>', '<span>{d.deltaScaleMid}</span>'],
  ['<span>25°C+ (Extreme Danger Zone Stratification)</span>', '<span>{d.deltaScaleHigh}</span>'],
  ['At temperatures strictly maintained above 57.2°C (135°F), Bacillus cereus and Clostridium perfringens endospores remain dormant. Zero vegetative growth or pre-formed toxin synthesis occurs. Food is safe for immediate public service.', '{d.defaultClinicalText}'],
  ['Maintain current operating procedures. Keep water well filled with 80°C hot water, keep covered during non-peak intervals, and stir every 30 minutes to homogenize boundary layer temperatures.', '{d.defaultActionText}'],
  ['Steam Table Pan Cross-Section &amp; Thermal Stratification Model', '{d.svgTitle}'],
  ['Ambient Air Layer (Evaporative Boundary Loss) • <tspan id="svg-draft-temp" font-weight="bold">22°C</tspan>', '{d.svgAirLayerPre}<tspan id="svg-draft-temp" font-weight="bold">22°C</tspan>'],
  ['Stainless Table Housing', '{d.svgHousing}'],
  ['Wet Water Bath • 80°C (Convective Condensing Steam)', '{d.svgWaterText}'],
  ['Surface Layer: 61.4°C', '{d.svgSurfaceTag}'],
  ['Core Food: 71.0°C', '{d.svgCoreTag}'],
  ['Pan Base: 75.0°C', '{d.svgBaseTag}'],
  ['COMPLIANT (&gt;135°F)', '{d.defaultFdaStatus}']
];

for (const [find, rep] of templateReplacements) {
  templatePart = templatePart.replace(find, rep);
}
src = frontmatterPart + templatePart;

// Add Clostridium perfringens Proliferation indicator bar above Delta T bar if not present
if (!src.includes('id="cp-status"')) {
  src = src.replace(
    '    <!-- Thermal Stratification Gradient Visualizer Bar -->',
    `    <!-- Anaerobic Clostridium perfringens Risk Strip -->
    <div class="mb-4 px-4 py-2.5 rounded-xl bg-surface-soft border border-hairline flex flex-wrap items-center justify-between gap-2 text-xs">
      <span class="font-bold text-ink flex items-center gap-1.5">
        <span>🧬</span> {d.cPerfringensRiskLabel}:
      </span>
      <span id="cp-status" class="font-mono font-bold text-emerald-700">{d.defaultCpStatus}</span>
    </div>

    <!-- Thermal Stratification Gradient Visualizer Bar -->`
  );
}

// 4. Add Related Kitchen Safety Tools Strip before root closing </div> + replace <script>
const CROSS_LINKS_STRIP = `
  <!-- Related Hot-Holding, Cooling & Pathogen Safety Tools Strip -->
  <div class="mt-10 border-t border-hairline pt-6">
    <p class="text-xs font-bold uppercase tracking-wider text-muted mb-3">
      {lang === 'es' ? 'Herramientas Relacionadas de Mantenimiento en Caliente y Control de Esporas' :
       lang === 'pt' ? 'Ferramentas Relacionadas de Manutenção a Quente e Controle de Esporos' :
       lang === 'zh-cn' ? '相关热保温、急冷控温与芽孢安全工具' :
       lang === 'ja' ? '関連する温蔵保持・急速冷却・芽胞衛生ツール' :
       'Related Hot-Holding, Cooling & Spore Safety Tools'}
    </p>
    <div class="flex flex-wrap gap-2.5">
      <a href={\`\${localePrefix}/tools/commercial-blast-chiller-spore-modeler/\`} class="text-xs font-medium px-3.5 py-2 rounded-xl bg-surface-soft hover:bg-surface-strong border border-hairline text-ink transition-colors flex items-center gap-1.5">
        <span>❄️</span> {lang === 'es' ? 'Simulador de Abatidores y Esporas' : lang === 'pt' ? 'Simulador de Ultracongeladores e Esporos' : lang === 'zh-cn' ? '商用急冻柜与芽孢动力学模拟器' : lang === 'ja' ? 'ブラストチラー芽胞モデラー' : 'Commercial Blast Chiller Spore Modeler'} &rarr;
      </a>
      <a href={\`\${localePrefix}/tools/commercial-immersion-circulator-modeler/\`} class="text-xs font-medium px-3.5 py-2 rounded-xl bg-surface-soft hover:bg-surface-strong border border-hairline text-ink transition-colors flex items-center gap-1.5">
        <span>🌊</span> {lang === 'es' ? 'Simulador de Baños Sous-Vide' : lang === 'pt' ? 'Simulador de Banhos Sous-Vide' : lang === 'zh-cn' ? '低温慢煮循环器水浴模型' : lang === 'ja' ? '低温調理水槽バイオフィルムモデラー' : 'Commercial Immersion Circulator Modeler'} &rarr;
      </a>
      <a href={\`\${localePrefix}/tools/slow-cooker-food-safety-checker/\`} class="text-xs font-medium px-3.5 py-2 rounded-xl bg-surface-soft hover:bg-surface-strong border border-hairline text-ink transition-colors flex items-center gap-1.5">
        <span>🥘</span> {lang === 'es' ? 'Seguridad en Olla Lenta / Crock-Pot' : lang === 'pt' ? 'Segurança em Slow Cooker / Crock-Pot' : lang === 'zh-cn' ? '慢炖锅食品安全检查器' : lang === 'ja' ? 'スロークッカー安全チェッカー' : 'Slow Cooker Food Safety Checker'} &rarr;
      </a>
      <a href={\`\${localePrefix}/tools/leftover-shelf-life-calculator/\`} class="text-xs font-medium px-3.5 py-2 rounded-xl bg-surface-soft hover:bg-surface-strong border border-hairline text-ink transition-colors flex items-center gap-1.5">
        <span>🗓️</span> {lang === 'es' ? 'Calculadora USDA de Sobras' : lang === 'pt' ? 'Calculadora USDA de Sobras' : lang === 'zh-cn' ? 'USDA 剩菜保质期计算器' : lang === 'ja' ? 'USDA 残り物保存期限計算ツール' : 'USDA Leftover Shelf-Life Calculator'} &rarr;
      </a>
      <a href={\`\${localePrefix}/tools/internal-cooking-temp-chart/\`} class="text-xs font-medium px-3.5 py-2 rounded-xl bg-surface-soft hover:bg-surface-strong border border-hairline text-ink transition-colors flex items-center gap-1.5">
        <span>🌡️</span> {lang === 'es' ? 'Tabla USDA de Temperaturas Internas' : lang === 'pt' ? 'Tabela USDA de Temperaturas Internas' : lang === 'zh-cn' ? 'USDA 安全烹饪中心温度表' : lang === 'ja' ? 'USDA 安全な調理中心温度チャート' : 'USDA Internal Cooking Temp Chart'} &rarr;
      </a>
    </div>
  </div>`;

const NEW_SCRIPT = `<script is:inline define:vars={{ modelData: localizedData, dict: d, jsI18n, toolUrl }}>
  (function() {
    const panSelect = document.getElementById('pan-select');
    const matrixSelect = document.getElementById('matrix-select');
    const wellSelect = document.getElementById('well-select');
    const protocolSelect = document.getElementById('protocol-select');
    const hoursSlider = document.getElementById('hours-slider');
    const hoursVal = document.getElementById('hours-val');
    const draftSlider = document.getElementById('draft-slider');
    const draftVal = document.getElementById('draft-val');

    const surfaceTempVal = document.getElementById('surface-temp-val');
    const surfaceBadge = document.getElementById('surface-badge');
    const coreTempVal = document.getElementById('core-temp-val');
    const coreBadge = document.getElementById('core-badge');
    const wellBathText = document.getElementById('well-bath-text');
    const pathogenVal = document.getElementById('pathogen-val');
    const pathogenBadge = document.getElementById('pathogen-badge');
    const cereulideVal = document.getElementById('cereulide-val');
    const cereulideBadge = document.getElementById('cereulide-badge');
    const cpStatus = document.getElementById('cp-status');
    const deltaVal = document.getElementById('delta-val');
    const deltaBar = document.getElementById('delta-bar');
    const statusBadge = document.getElementById('status-badge');
    const clinicalText = document.getElementById('clinical-text');
    const actionText = document.getElementById('action-text');
    const fdaStatus = document.getElementById('fda-status');
    const copyBtn = document.getElementById('copy-btn');
    const copyText = document.getElementById('copy-text');

    const svgDraftTemp = document.getElementById('svg-draft-temp');
    const svgWaterBath = document.getElementById('svg-water-bath');
    const svgWaterText = document.getElementById('svg-water-text');
    const svgSurfaceLine = document.getElementById('svg-surface-line');
    const svgSurfaceTag = document.getElementById('svg-surface-tag');
    const svgCoreTag = document.getElementById('svg-core-tag');
    const svgBaseTag = document.getElementById('svg-base-tag');
    const gradSurface = document.getElementById('grad-surface');
    const gradCore = document.getElementById('grad-core');
    const gradBase = document.getElementById('grad-base');

    function calculateSimulation() {
      const panId = panSelect.value;
      const matrixId = matrixSelect.value;
      const wellId = wellSelect.value;
      const protocolId = protocolSelect.value;
      const hours = parseFloat(hoursSlider.value);
      const draftC = parseFloat(draftSlider.value);

      hoursVal.textContent = \`\${hours.toFixed(1)} \${jsI18n.hoursUnit}\`;
      draftVal.textContent = \`\${draftC.toFixed(0)}°C (\${((draftC * 9/5) + 32).toFixed(1)}°F)\`;

      const panObj = modelData.holdingPanArchitectures.find(p => p.id === panId) || modelData.holdingPanArchitectures[0];
      const matrixObj = modelData.foodMatrixProfiles.find(m => m.id === matrixId) || modelData.foodMatrixProfiles[0];
      const wellObj = modelData.waterWellOperationalStates.find(w => w.id === wellId) || modelData.waterWellOperationalStates[0];
      const protocolObj = modelData.panCoverageAndStirringProtocols.find(pr => pr.id === protocolId) || modelData.panCoverageAndStirringProtocols[0];

      const panBaseTemp = wellObj.wellTempC > 90
        ? 105.0
        : wellObj.wellTempC - 2.5;

      const rawDelta = panObj.thermalStratificationDeltaC * wellObj.stratificationMultiplier;
      const roomDraftPenalty = (25.0 - draftC) * 0.45;
      const surfaceCoolingMitigation = protocolObj.surfaceCoolingReductionPercent / 100;
      const stirringMitigation = protocolObj.stratificationReductionPercent / 100;

      const effectiveDelta = Math.min(
        20.0,
        Math.max(1.5, (rawDelta + roomDraftPenalty) * (1 - surfaceCoolingMitigation * 0.7) * (1 - stirringMitigation * 0.75))
      );

      let surfaceTemp = Math.round((panBaseTemp - effectiveDelta) * 10) / 10;
      let coreTemp = Math.round((panBaseTemp - (effectiveDelta * 0.42)) * 10) / 10;

      if (wellId === 'dry-well-unfilled') {
        surfaceTemp = Math.round(Math.max(draftC + 10, 42.0 - (hours * 1.5)) * 10) / 10;
        coreTemp = Math.round(Math.max(48.0, 56.0 - (hours * 2.0)) * 10) / 10;
      }

      const surfaceTempF = ((surfaceTemp * 9/5) + 32).toFixed(1);
      const coreTempF = ((coreTemp * 9/5) + 32).toFixed(1);
      const wellTempF = ((wellObj.wellTempC * 9/5) + 32).toFixed(1);

      surfaceTempVal.textContent = surfaceTemp.toFixed(1);
      coreTempVal.textContent = coreTemp.toFixed(1);
      wellBathText.textContent = \`\${wellObj.wellTempC}°C (\${wellTempF}°F)\`;

      const isSurfaceInDangerZone = surfaceTemp < 57.2;
      let vegetativeCount = matrixObj.basalSporeDensityCfuPerG;
      let cereulideNgPerG = 0.0;

      if (isSurfaceInDangerZone) {
        let growthEfficiency = 0.0;
        if (surfaceTemp >= 35 && surfaceTemp <= 48) {
          growthEfficiency = 1.0;
        } else if (surfaceTemp > 48 && surfaceTemp < 55) {
          growthEfficiency = (55 - surfaceTemp) / 7.0;
        } else if (surfaceTemp >= 20 && surfaceTemp < 35) {
          growthEfficiency = (surfaceTemp - 15) / 20.0;
        }

        const effectiveDoublingHours = (matrixObj.doublingTimeMinutesAt42C / 60) / Math.max(0.1, growthEfficiency);
        const doublings = hours / effectiveDoublingHours;
        vegetativeCount = Math.min(5.0e7, Math.round(matrixObj.basalSporeDensityCfuPerG * Math.pow(2, doublings)));

        if (matrixObj.cereulideSynthesisPermissive && surfaceTemp >= 30 && surfaceTemp <= 50) {
          if (vegetativeCount > 100000) {
            const hoursAboveThreshold = Math.max(0.5, hours - (effectiveDoublingHours * 9.5));
            cereulideNgPerG = Math.round(Math.min(45.0, (vegetativeCount / 100000) * 1.8 * hoursAboveThreshold) * 10) / 10;
          }
        }
      }

      pathogenVal.textContent = vegetativeCount >= 10000
        ? vegetativeCount.toExponential(2).replace('+', '')
        : vegetativeCount.toLocaleString();

      cereulideVal.textContent = cereulideNgPerG.toFixed(1);

      const deltaT = Math.round((panBaseTemp - surfaceTemp) * 10) / 10;
      deltaVal.textContent = \`Δ \${deltaT}°C (\${jsI18n.deltaBase} \${panBaseTemp.toFixed(0)}°C → \${jsI18n.deltaSurface} \${surfaceTemp.toFixed(1)}°C)\`;
      const deltaBarPercent = Math.min(100, Math.max(5, Math.round((deltaT / 25) * 100)));
      deltaBar.style.width = \`\${deltaBarPercent}%\`;

      if (surfaceTemp >= 57.2) {
        surfaceBadge.className = 'inline-block px-2 py-0.5 text-[10px] font-bold rounded mt-1 bg-emerald-100 text-emerald-800';
        surfaceBadge.textContent = \`\${jsI18n.surfaceAbovePre}\${surfaceTempF}°F)\`;
        statusBadge.className = 'px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-emerald-100 text-emerald-900 border border-emerald-300';
        statusBadge.textContent = jsI18n.statusCompliant;
        fdaStatus.className = 'text-emerald-700 font-bold';
        fdaStatus.textContent = jsI18n.fdaCompliant;
        deltaBar.className = 'bg-emerald-500 h-full rounded-full transition-all duration-300';
      } else if (surfaceTemp >= 50.0 && hours <= 2.0) {
        surfaceBadge.className = 'inline-block px-2 py-0.5 text-[10px] font-bold rounded mt-1 bg-amber-100 text-amber-800';
        surfaceBadge.textContent = \`\${jsI18n.surfaceMarginalPre}\${surfaceTempF}\${jsI18n.surfaceMarginalPost}\`;
        statusBadge.className = 'px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-amber-100 text-amber-900 border border-amber-300';
        statusBadge.textContent = jsI18n.statusWarning;
        fdaStatus.className = 'text-amber-700 font-bold';
        fdaStatus.textContent = jsI18n.fdaWarning;
        deltaBar.className = 'bg-amber-500 h-full rounded-full transition-all duration-300';
      } else {
        surfaceBadge.className = 'inline-block px-2 py-0.5 text-[10px] font-bold rounded mt-1 bg-rose-100 text-rose-800';
        surfaceBadge.textContent = \`\${jsI18n.surfaceCriticalPre}\${surfaceTempF}\${jsI18n.surfaceCriticalPost}\`;
        statusBadge.className = 'px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-rose-100 text-rose-900 border border-rose-300';
        statusBadge.textContent = jsI18n.statusCritical;
        fdaStatus.className = 'text-rose-700 font-bold';
        fdaStatus.textContent = jsI18n.fdaCritical;
        deltaBar.className = 'bg-rose-500 h-full rounded-full transition-all duration-300';
      }

      if (coreTemp >= 57.2) {
        coreBadge.className = 'inline-block px-2 py-0.5 text-[10px] font-bold rounded mt-1 bg-emerald-100 text-emerald-800';
        coreBadge.textContent = \`\${coreTemp.toFixed(1)}°C (\${coreTempF}°F) ≥ 57.2°C\`;
      } else {
        coreBadge.className = 'inline-block px-2 py-0.5 text-[10px] font-bold rounded mt-1 bg-rose-100 text-rose-800';
        coreBadge.textContent = \`\${coreTemp.toFixed(1)}°C (\${coreTempF}°F) < 57.2°C\`;
      }

      if (vegetativeCount < 1000) {
        pathogenBadge.className = 'inline-block px-2 py-0.5 text-[10px] font-bold rounded mt-1 bg-emerald-100 text-emerald-800';
        pathogenBadge.textContent = jsI18n.pathogenBasal;
      } else if (vegetativeCount < 100000) {
        pathogenBadge.className = 'inline-block px-2 py-0.5 text-[10px] font-bold rounded mt-1 bg-amber-100 text-amber-800';
        pathogenBadge.textContent = jsI18n.pathogenBloom;
      } else {
        pathogenBadge.className = 'inline-block px-2 py-0.5 text-[10px] font-bold rounded mt-1 bg-rose-100 text-rose-800';
        pathogenBadge.textContent = jsI18n.pathogenHazardous;
      }

      if (cereulideNgPerG === 0.0) {
        cereulideBadge.className = 'inline-block px-2 py-0.5 text-[10px] font-bold rounded mt-1 bg-emerald-100 text-emerald-800';
        cereulideBadge.textContent = jsI18n.cereulideZero;
      } else if (cereulideNgPerG < 8.0) {
        cereulideBadge.className = 'inline-block px-2 py-0.5 text-[10px] font-bold rounded mt-1 bg-amber-100 text-amber-800';
        cereulideBadge.textContent = \`\${jsI18n.cereulideSubPre}\${cereulideNgPerG} ng/g)\`;
      } else {
        cereulideBadge.className = 'inline-block px-2 py-0.5 text-[10px] font-bold rounded mt-1 bg-rose-100 text-rose-800';
        cereulideBadge.textContent = \`\${jsI18n.cereulideToxicPre}\${cereulideNgPerG} ng/g)\`;
      }

      if (cpStatus) {
        if (surfaceTemp >= 57.2 && coreTemp >= 57.2) {
          cpStatus.className = 'font-mono font-bold text-emerald-700';
          cpStatus.textContent = jsI18n.cpDormant;
        } else if (vegetativeCount >= 100000) {
          cpStatus.className = 'font-mono font-bold text-rose-700';
          cpStatus.textContent = jsI18n.cpCritical;
        } else {
          cpStatus.className = 'font-mono font-bold text-amber-700';
          cpStatus.textContent = jsI18n.cpMonitoring;
        }
      }

      if (surfaceTemp >= 57.2) {
        clinicalText.textContent = jsI18n.clinicalSafe;
        actionText.textContent = jsI18n.actionSafe;
      } else if (cereulideNgPerG >= 8.0) {
        clinicalText.textContent = \`\${jsI18n.clinicalCereulidePre}\${cereulideNgPerG}\${jsI18n.clinicalCereulidePost}\`;
        actionText.textContent = jsI18n.actionCereulide;
      } else if (vegetativeCount >= 100000) {
        clinicalText.textContent = \`\${jsI18n.clinicalInfectiousPre}\${vegetativeCount.toExponential(1)}\${jsI18n.clinicalInfectiousPost}\`;
        actionText.textContent = jsI18n.actionInfectious;
      } else {
        clinicalText.textContent = \`\${jsI18n.clinicalMildPre}\${surfaceTemp.toFixed(1)}°C (\${surfaceTempF}°F)\${jsI18n.clinicalMildPost}\`;
        actionText.textContent = jsI18n.actionMild;
      }

      svgDraftTemp.textContent = \`\${draftC}°C\`;
      svgSurfaceTag.textContent = \`\${jsI18n.svgSurfacePrefix}\${surfaceTemp.toFixed(1)}°C (\${surfaceTempF}°F)\`;
      svgCoreTag.textContent = \`\${jsI18n.svgCorePrefix}\${coreTemp.toFixed(1)}°C (\${coreTempF}°F)\`;
      svgBaseTag.textContent = \`\${jsI18n.svgBasePrefix}\${panBaseTemp.toFixed(0)}°C\`;

      if (wellId === 'dry-well-unfilled') {
        svgWaterBath.setAttribute('fill', '#fecaca');
        svgWaterText.textContent = jsI18n.svgDryWell;
        svgWaterText.setAttribute('fill', '#991b1b');
      } else {
        svgWaterBath.setAttribute('fill', '#dbeafe');
        svgWaterText.textContent = \`\${jsI18n.svgWetWellPre}\${wellObj.wellTempC}\${jsI18n.svgWetWellPost}\`;
        svgWaterText.setAttribute('fill', '#1e40af');
      }

      if (surfaceTemp >= 57.2) {
        gradSurface.setAttribute('stop-color', '#34d399');
        gradCore.setAttribute('stop-color', '#fbbf24');
        gradBase.setAttribute('stop-color', '#f97316');
        svgSurfaceLine.setAttribute('stroke', '#059669');
      } else if (surfaceTemp >= 50.0) {
        gradSurface.setAttribute('stop-color', '#f59e0b');
        gradCore.setAttribute('stop-color', '#fbbf24');
        gradBase.setAttribute('stop-color', '#f97316');
        svgSurfaceLine.setAttribute('stroke', '#d97706');
      } else {
        gradSurface.setAttribute('stop-color', '#38bdf8');
        gradCore.setAttribute('stop-color', '#fbbf24');
        gradBase.setAttribute('stop-color', '#ef4444');
        svgSurfaceLine.setAttribute('stroke', '#0284c7');
      }
    }

    document.querySelectorAll('.preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const pId = btn.getAttribute('data-preset');
        const preset = modelData.presetScenarios.find(p => p.id === pId);
        if (!preset) return;

        panSelect.value = preset.panId;
        matrixSelect.value = preset.matrixId;
        wellSelect.value = preset.wellId;
        protocolSelect.value = preset.protocolId;
        hoursSlider.value = preset.holdingHours;
        draftSlider.value = preset.ambientDraftTempC;

        calculateSimulation();
      });
    });

    copyBtn.addEventListener('click', async () => {
      const reportText = \`\${jsI18n.repTitle}
\${jsI18n.repGenerated}: \${new Date().toISOString()}
\${jsI18n.repPan}: \${panSelect.options[panSelect.selectedIndex].text}
\${jsI18n.repMatrix}: \${matrixSelect.options[matrixSelect.selectedIndex].text}
\${jsI18n.repWell}: \${wellSelect.options[wellSelect.selectedIndex].text}
\${jsI18n.repProtocol}: \${protocolSelect.options[protocolSelect.selectedIndex].text}
\${jsI18n.repDuration}: \${hoursSlider.value} \${jsI18n.hoursUnit} | \${jsI18n.repDraft}: \${draftSlider.value}°C

\${jsI18n.repResults}
- \${jsI18n.repSurfaceTemp}: \${surfaceTempVal.textContent}°C (\${((parseFloat(surfaceTempVal.textContent) * 9/5) + 32).toFixed(1)}°F)
- \${jsI18n.repCoreTemp}: \${coreTempVal.textContent}°C
- \${jsI18n.repDelta}: \${deltaVal.textContent}
- \${jsI18n.repPathogen}: \${pathogenVal.textContent} CFU/g
- \${jsI18n.repCereulide}: \${cereulideVal.textContent} ng/g
- \${jsI18n.repCp}: \${cpStatus ? cpStatus.textContent : ''}
- \${jsI18n.repFda}: \${statusBadge.textContent}
- \${jsI18n.repAction}: \${actionText.textContent}
\${jsI18n.repUrl}: \${toolUrl}\`;

      try {
        await navigator.clipboard.writeText(reportText);
        const originalText = copyText.textContent;
        copyText.textContent = dict.copiedFeedback;
        setTimeout(() => {
          copyText.textContent = originalText;
        }, 3000);
      } catch (e) {
        console.error('Failed to copy report:', e);
      }
    });

    panSelect.addEventListener('change', calculateSimulation);
    matrixSelect.addEventListener('change', calculateSimulation);
    wellSelect.addEventListener('change', calculateSimulation);
    protocolSelect.addEventListener('change', calculateSimulation);
    hoursSlider.addEventListener('input', calculateSimulation);
    draftSlider.addEventListener('input', calculateSimulation);

    calculateSimulation();
  })();
</script>`;

const oldScriptAnchor = /<\/div>\s*<script define:vars=\{\{ modelData, dict: d \}\}>[\s\S]*<\/script>/;
if (!src.includes('Related Hot-Holding, Cooling & Spore Safety Tools')) {
  src = src.replace(oldScriptAnchor, `${CROSS_LINKS_STRIP}\n</div>\n\n${NEW_SCRIPT}`);
}

fs.writeFileSync(compPath, src, 'utf8');
console.log('✅ Successfully upgraded CommercialSteamTableSporeModeler.astro across all 5 languages');
