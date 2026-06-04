import { Drug, Regimen } from '../types';

export const CHEMO_DRUGS: Drug[] = [
  {
    id: 'pemetrexed',
    name: '培美他塞',
    englishName: 'Pemetrexed',
    standardDoseRate: 500,
    doseUnit: 'mg/m²',
    category: 'antimetabolite',
    categoryLabel: '抗代谢药',
    administration: '静脉滴注 10 分钟以上。给药顺序：在顺铂之前给药。',
    dilution: '用 0.9% 氯化钠注射液稀释至 100ml (配置后溶液浓度不得大于 20mg/ml)。',
    interval: '每 21 天为 1 个周期（第 1 天给药）。',
    premedication: [
      '叶酸：自首次给药前 7 天开始，每日口服叶酸 400μg，直至化疗结束或最后一次给药后 21 天。',
      '维生素B12：自首次给药前 1 周内，肌肉注射维生素 B12 1000μg，此后每 3 个周期（约 9 周）注射一次。',
      '地塞米松：在培美他塞给药前一日、给药当日和给药后一日，每日 2 次，每次口服地塞米松 4mg（共 3 天，预防皮疹）。'
    ],
    contraindications: [
      '对培美他塞或制剂中任何辅料过敏者禁用。',
      '严重肾功能不全者（肌酐清除率 CrCl < 45 ml/min）禁用或慎用。',
      '严重骨髓抑制者（中性粒细胞 < 1.5 × 10⁹/L，血小板 < 100 × 10⁹/L）禁用。',
      '哺乳期妇女禁用，孕妇禁用。'
    ],
    monitoring: [
      '血常规：密切监测白细胞、中性粒细胞、血小板及红细胞计数。',
      '肾功能：每次化疗前必须检查血肌酐和计算肌酐清除率。',
      '肝功能：定期复查 ALT、AST 和总胆红素。'
    ],
    safeRange: { min: 400, max: 600 }
  },
  {
    id: 'cisplatin',
    name: '顺铂',
    englishName: 'Cisplatin',
    standardDoseRate: 75,
    doseUnit: 'mg/m²',
    category: 'platinum',
    categoryLabel: '铂类配合物',
    administration: '充分稀释后静脉滴注（通常加入 250-500ml 液体中，滴注时间大于 2 小时）。给药时需密切监测尿量。',
    dilution: '必须加入含有生理盐水的液体中（如 0.9% 氯化钠注射液或 5% 葡萄糖氯化钠注射液 250-500ml），禁止用无盐水配置。',
    interval: '每 21 天为 1 个周期。可单日给药（第 1 天），或分 2-3 天给药（如第 1-3 天分次滴注以减轻胃肠毒性）。',
    premedication: [
      '水化碱化（核心）：化疗当天及后数天必须给予充分输液水化（通常每日需输液 2000-3000ml，确保尿量 > 100-150ml/h）。必要时使用甘露醇利尿。',
      '强效止吐：由于顺铂具有极高度致吐性，必须在给药前半小时联合使用强效止吐药：三联止吐（5-HT3 受体拮抗剂如司琼类 + NK1 受体拮抗剂如阿瑞匹坦 + 地塞米松）。'
    ],
    contraindications: [
      '肾功能损伤患者（CrCl < 50-60 ml/min）禁用，使用时有严重肾毒性风险。',
      '听力受损者禁用（顺铂具明显的耳毒性，可引起不可逆性耳鸣或高频听力丧失）。',
      '严重骨髓抑制者禁用。',
      '周围神经病变患者禁用。'
    ],
    monitoring: [
      '肾毒性：密切监测血肌酐、尿素氮、血清钾/镁（易导致低钾、低镁血症），观察每日精确尿量。',
      '耳毒性：注意有无耳鸣、听力下降，必要时做听力图检查。',
      '神经毒性：注意手足发麻、感觉减退。'
    ],
    safeRange: { min: 60, max: 100 }
  },
  {
    id: 'carboplatin',
    name: '卡铂',
    englishName: 'Carboplatin',
    standardDoseRate: 5,
    doseUnit: 'AUC',
    category: 'platinum',
    categoryLabel: '铂类配合物',
    administration: '静脉滴注 20-30 分钟。剂量由 Calvert 公式计算：总剂量(mg) = 目标 AUC × (GFR + 25)。GFR 常用肌酐清除率 CrCl（Cockcroft-Gault 公式计算值）代入，建议设定 CrCl 上限为 125 ml/min，避免超剂量中毒。',
    dilution: '可用 5% 葡萄糖注射液或 0.9% 氯化钠注射液 250-500ml 稀释。',
    interval: '每 21 天或 28 天为 1 个周期（第 1 天给药）。',
    premedication: [
      '止吐：具有中度到高度致吐性，需使用 5-HT3 受体拮抗剂联用地塞米松。',
      '由于卡铂不需强行补液水化，但仍需嘱患者多饮水。'
    ],
    contraindications: [
      '严重骨髓抑制（特别是严重血小板减少，血小板 < 75 × 10⁹/L）禁用。',
      '严重肾功能不全者禁用（若 CrCl < 20-30 ml/min，卡铂排泄明显延迟，蓄积毒性剧增）。',
      '对卡铂过敏或其它含铂化合物过敏者。'
    ],
    monitoring: [
      '血小板计数（极重要）：卡铂的限制性毒性是骨髓抑制，尤以血小板减少为主，其低谷通常出现在给药后 14-21 天。',
      '肾功能、电解质。'
    ],
    safeRange: { min: 4, max: 6 }
  },
  {
    id: 'paclitaxel',
    name: '紫杉醇',
    englishName: 'Paclitaxel',
    standardDoseRate: 175,
    doseUnit: 'mg/m²',
    category: 'taxane',
    categoryLabel: '植物碱/微管稳定剂',
    administration: '静脉滴注 3 小时。滴注时推荐使用精密过滤器的非聚氯乙烯（Non-PVC）输液器及玻璃或聚烯烃容器，防止毒性增塑剂（DEHP）析出。',
    dilution: '用 0.9% 氯化钠注射液或 5% 葡萄糖注射液稀释至终浓度 0.3-1.2 mg/ml 之间。',
    interval: '每 21 天为 1 个周期（第 1 天给药）；或采用周疗（如 60-80 mg/m²，每周 1 次，连续 3 周，休息 1 周）。',
    premedication: [
      '抗过敏预处理（极其重要，预防过敏性休克）：',
      '1. 地塞米松：给药前 12 小时和 6 小时前，分别口服地塞米松 20mg，若为紧急化疗，可在输注前 30 分钟静脉注射地塞米松 10-20mg。',
      '2. 异丙嗪/苯海拉明：给药前 30-60 分钟肌肉注射 25-50mg（或静脉注射）。',
      '3. H2受体拮抗剂：给药前 30-60 分钟静脉注射西咪替丁 300mg 或雷尼替丁 50mg。'
    ],
    contraindications: [
      '对紫杉醇或含有聚氧乙烯蓖麻油的物质过敏者禁用。',
      '基线中性粒细胞计数 < 1.5 × 10⁹/L 的患者禁用。',
      '严重肝功能不全者（总胆红素大于正常上限 3 倍以上）禁用。',
      '妊娠期及哺乳期妇女禁用。'
    ],
    monitoring: [
      '过敏反应：滴注的前 10-20 分钟是过敏发生高危期，必须在床旁密切监护呼吸、血压、心率。若发现胸闷、严重低血压、皮疹、呼吸困难立刻停药抢救。',
      '骨髓抑制：监测白细胞低谷，特别是中性粒细胞减少症。',
      '周围神经病变（麻木、针刺感、手足袜套样感觉异常）。'
    ],
    safeRange: { min: 135, max: 200 }
  },
  {
    id: 'docetaxel',
    name: '多西他赛',
    englishName: 'Docetaxel',
    standardDoseRate: 75,
    doseUnit: 'mg/m²',
    category: 'taxane',
    categoryLabel: '植物碱/微管稳定剂',
    administration: '静脉滴注 1 小时。需使用 Non-PVC 输液器材。',
    dilution: '用 0.9% 氯化钠注射液或 5% 葡萄糖注射液稀释，推荐终浓度在 0.3-0.74 mg/ml 之间。',
    interval: '每 21 天为 1 个周期（第 1 天给药）。',
    premedication: [
      '预防体液潴留和过敏：多西他赛输注前一日开始口服地塞米松，每日 2 次，每次 8mg，连续服用 3 天（每天总计 16mg），能够明显减轻严重水肿、胸腔积液、极度疲劳及过敏反应。'
    ],
    contraindications: [
      '对多西他赛或聚山梨酯-80（吐温-80）过敏者禁用。',
      '基线中性粒细胞计数 < 1.5 × 10⁹/L。',
      '严重肝功能障碍者禁用（多西他赛由肝脏代谢，肝损时毒性急剧成倍增加）。'
    ],
    monitoring: [
      '骨髓抑制：中性粒细胞减少症是多西他赛最主要的毒副作用，需在用药第 7-10 天定期查血常规。',
      '体液潴留：注意观察有无踝部水肿、体重异常快速增加、下肢沉重，若有胸闷呼吸困难需排除胸腔积液。',
      '皮肤和指甲变色、脱落。'
    ],
    safeRange: { min: 60, max: 100 }
  },
  {
    id: 'gemcitabine',
    name: '吉西他滨',
    englishName: 'Gemcitabine',
    standardDoseRate: 1000,
    doseUnit: 'mg/m²',
    category: 'antimetabolite',
    categoryLabel: '抗代谢药',
    administration: '静脉滴注 30 分钟。延长滴注时间和提高给药频率会增加毒性，滴注时间限制在 60 分钟以内。',
    dilution: '用不含防腐剂的 0.9% 氯化钠注射液溶解后，可进一步用 0.9% 氯化钠稀释，使其终浓度在 0.1-10 mg/ml。',
    interval: '每 21 天为 1 个周期，在第 1 天和第 8 天给药。',
    premedication: [
      '止吐：中度致吐风险，常规使用 5-HT3 受体拮抗剂配伍糖皮质激素。',
      '流感样症状防治：少部分患者在用药后 24-48 小时出现发热、肌肉酸痛、寒战，可用解热镇痛药（如对乙酰氨基酚）对症处理。'
    ],
    contraindications: [
      '对吉西他滨过敏者禁用。',
      '严重肾、肝功能不全者禁用或慎用。',
      '严重骨髓抑制患者禁用。'
    ],
    monitoring: [
      '骨髓抑制（特别是血小板降低）：容易出现蓄积性血小板减少，需每周核查血小板，必要时在第 8 天用药前因血象原因延期或减量。',
      '间质性肺炎：罕见但致命，若用药后出现不明原因呼吸困难、干咳，应立即停药检查肺部。'
    ],
    safeRange: { min: 800, max: 1250 }
  },
  {
    id: 'etoposide',
    name: '依托泊苷',
    englishName: 'Etoposide',
    standardDoseRate: 100,
    doseUnit: 'mg/m²',
    category: 'podophyllotoxin',
    categoryLabel: '植物碱/拓扑异构酶II抑制剂',
    administration: '缓慢静脉滴注（滴注时间不得少于 30-60 分钟）。切忌静脉推注或快速滴注，这会导致严重甚至致命的低血压。',
    dilution: '用 0.9% 氯化钠注射液或 5% 葡萄糖注射液稀释。由于易析出结晶，配置后的溶液物理稳定性有限（终浓度建议在 0.2-0.4 mg/ml 之间），配置后应尽快滴注完。',
    interval: '每 21 天为 1 个周期，通常在第 1、2、3 天连续给药。',
    premedication: [
      '缓慢滴注：床旁注意观察滴速，若患者出现头晕、潮红、出冷汗，需立刻暂停药液测量血压，可酌情减缓滴速或升压处理。',
      '止吐：轻至中度致吐性，常规止吐即可。'
    ],
    contraindications: [
      '对依托泊苷过敏者禁用。',
      '严重骨髓抑制（中性粒细胞 < 1.0 × 10⁹/L）禁用。',
      '重度肝肾功能不全、严重心脏疾病患者禁用。'
    ],
    monitoring: [
      '血压：滴注期间定时监测血压。',
      '骨髓抑制：白细胞和血小板减少是剂量限制性毒性，低谷出现在给药后 7-14 天。',
      '静脉炎：由于呈偏酸性（pH 3-4），需注意避免药液渗漏引致局部组织坏死。'
    ],
    safeRange: { min: 80, max: 120 }
  },
  {
    id: 'vinorelbine',
    name: '长春瑞滨',
    englishName: 'Vinorelbine',
    standardDoseRate: 25,
    doseUnit: 'mg/m²',
    category: 'vinca_alkaloids',
    categoryLabel: '植物碱/微管抑制剂',
    administration: '快速静脉注射（通常在 6-10 分钟内，不得超过 20 分钟），之后必须立即用大量 0.9% 氯化钠注射液（约 200-250ml）冲洗血管。此药为极强的强发疱剂（Vesicant），渗漏会导致大面积坏死。推荐采用中心静脉（PICC/PORT）给药。',
    dilution: '用 0.9% 氯化钠注射液稀释至 20-50ml 之间。',
    interval: '每 21 天为 1 个周期，在第 1 天和第 8 天给药。',
    premedication: [
      '防外渗准备：仔细确认穿刺部位无硬结、回血流畅，严格确保不渗漏。若外渗，应立刻停止物理回抽并局部冷敷，注射解毒剂。',
      '止吐：中度致吐，一般常规止吐。'
    ],
    contraindications: [
      '对长春碱类药物过敏者禁用。',
      '中性粒细胞计数 < 1.5 × 10⁹/L。',
      '深部周围静脉炎及严重外周静脉阻塞变者不宜周静脉注射。',
      '严重肝功能不全者禁用。'
    ],
    monitoring: [
      '血管监测：注意观察输注血管局部硬化、发红、疼痛等静脉炎征象。',
      '肠道蠕动情况（重要）：长春瑞滨有显著神经毒性，易引起植物神经受损，引致麻痹性肠梗阻（严重便秘、腹痛），需嘱患者进食高纤维膳食保持大便通畅，必要时提前给予缓泻剂。'
    ],
    safeRange: { min: 20, max: 30 }
  }
];

export const CHEMO_REGIMENS: Regimen[] = [
  {
    id: 'AP_pemetrexed_cisplatin',
    name: 'AP 方案 (培美他塞 + 顺铂)',
    englishName: 'AP (Pemetrexed + Cisplatin)',
    description: '非鳞状非小细胞肺癌（NSCLC）一线或辅助治疗的标准方案。培美他塞具有骨髓抑制小、耐受性好的特点，是腺癌患者的首选。',
    drugIds: ['pemetrexed', 'cisplatin'],
    type: 'NSCLC',
    recommendedCycle: '每 21 天为 1 个周期。第 1 天培美他塞 500 mg/m² 滴注，第 1 天顺铂 75 mg/m²（或第 1-3 天分次）滴注。'
  },
  {
    id: 'AC_pemetrexed_carboplatin',
    name: 'AC 方案 (培美他塞 + 卡铂)',
    englishName: 'AC (Pemetrexed + Carboplatin)',
    description: '非鳞状非小细胞肺癌的一线方案之一。适用于无法耐受顺铂大剂量水化或中重度耳毒性、肾功能不全的腺癌患者。配置卡铂使用 Calvert 化学计量公式计算。',
    drugIds: ['pemetrexed', 'carboplatin'],
    type: 'NSCLC',
    recommendedCycle: '每 21 天为 1 个周期。第 1 天培美他塞 500 mg/m²，第 1 天卡铂 AUC 5 滴注。'
  },
  {
    id: 'TP_paclitaxel_cisplatin',
    name: 'TP 方案 (紫杉醇 + 顺铂)',
    englishName: 'TP (Paclitaxel + Cisplatin)',
    description: '广泛适用于非小细胞肺癌（腺癌、鳞癌）的一线治疗。紫杉醇抗肿瘤活性强，但需注意抗过敏预处理。',
    drugIds: ['paclitaxel', 'cisplatin'],
    type: 'NSCLC',
    recommendedCycle: '每 21 天为 1 个周期。第 1 天紫杉醇 135-175 mg/m² 滴注 3 小时，第 1 天或分 1-3 天顺铂 75 mg/m² 滴注。'
  },
  {
    id: 'TC_paclitaxel_carboplatin',
    name: 'TC 方案 (紫杉醇 + 卡铂)',
    englishName: 'TC (Paclitaxel + Carboplatin)',
    description: '临床最常用的晚期 NSCLC 方案之一。卡铂代替顺铂后，肾脏、胃肠道及神经毒性明显减轻，但骨髓抑制（特别是血小板降低）发生率更高。',
    drugIds: ['paclitaxel', 'carboplatin'],
    type: 'NSCLC',
    recommendedCycle: '每 21 天为 1 个周期。第 1 天紫杉醇 175 mg/m² 滴注，第 1 天卡铂 AUC 5 滴注。'
  },
  {
    id: 'GP_gemcitabine_cisplatin',
    name: 'GP 方案 (吉西他滨 + 顺铂)',
    englishName: 'GP (Gemcitabine + Cisplatin)',
    description: '肺鳞癌一线治疗经典方案。吉西他滨对鳞癌患者疗效更明显，但对于腺癌疗效不及培美他塞。第 8 天需返院查血常规再次用药。',
    drugIds: ['gemcitabine', 'cisplatin'],
    type: 'NSCLC',
    recommendedCycle: '每 21 天为 1 个周期。第 1、8 天吉西他滨 1000 mg/m² 滴注，第 1 天（或分天）顺铂 75-80 mg/m² 滴注。'
  },
  {
    id: 'GC_gemcitabine_carboplatin',
    name: 'GC 方案 (吉西他滨 + 卡铂)',
    englishName: 'GC (Gemcitabine + Carboplatin)',
    description: '用于晚期肺鳞癌、顺铂不耐受者的经典方案。需高度监控由于吉西他滨与卡铂协同作用而叠加的血小板减少症风险。',
    drugIds: ['gemcitabine', 'carboplatin'],
    type: 'NSCLC',
    recommendedCycle: '每 21 天为 1 个周期。第 1、8 天吉西他滨 1000 mg/m²，第 1 天卡铂 AUC 5 滴注。'
  },
  {
    id: 'DP_docetaxel_cisplatin',
    name: 'DP 方案 (多西他赛 + 顺铂)',
    englishName: 'DP (Docetaxel + Cisplatin)',
    description: '非小细胞肺癌的一线及二线化疗方案，具有良好的微管解聚阻断效果。需特别预服地塞米松以防严重的水钠潴留。',
    drugIds: ['docetaxel', 'cisplatin'],
    type: 'NSCLC',
    recommendedCycle: '每 21 天为 1 个周期。第 1 天多西他赛 75 mg/m² 滴注，第 1 天或第 1-3 天顺铂 75 mg/m² 滴注。'
  },
  {
    id: 'EP_etoposide_cisplatin',
    name: 'EP 方案 (足叶乙苷 + 顺铂)',
    englishName: 'EP (Etoposide + Cisplatin)',
    description: '小细胞肺癌（SCLC）的一线标准首选方案（局限期/广泛期），也常用于联合放疗。依托泊苷对小细胞分化肿瘤具极高敏感度。',
    drugIds: ['etoposide', 'cisplatin'],
    type: 'Both',
    recommendedCycle: '每 21 天为 1 个周期。第 1、2、3 天依托泊苷 100 mg/m² 缓慢滴注，第 1 天（或分 1-3 天）顺铂 75-80 mg/m² 滴注。'
  },
  {
    id: 'EC_etoposide_carboplatin',
    name: 'EC 方案 (足叶乙苷 + 卡铂)',
    englishName: 'EC (Etoposide + Carboplatin)',
    description: '广泛期小细胞肺癌的一线标准经典治疗方案。卡铂的引入使患者不需水化、恶心呕吐和肾毒性极低，极其适合老年或合并心肺功能基础病的患者。',
    drugIds: ['etoposide', 'carboplatin'],
    type: 'Both',
    recommendedCycle: '每 21 天为 1 个周期。第 1、2、3 天依托泊苷 100 mg/m² 缓慢滴注，第 1 天卡铂 AUC 5 滴注。'
  },
  {
    id: 'NP_vinorelbine_cisplatin',
    name: 'NP 方案 (长春瑞滨 + 顺铂)',
    englishName: 'NP (Vinorelbine + Cisplatin)',
    description: '早期非小细胞肺癌完全切除术后辅助化疗（国健指南 A 类推荐方案）及晚期 NSCLC 治疗。长春瑞滨给药需绝对预防渗漏以及麻痹性肠梗阻（引起严重便秘）。',
    drugIds: ['vinorelbine', 'cisplatin'],
    type: 'NSCLC',
    recommendedCycle: '每 21 天为 1 个周期。第 1、8 天长春瑞滨 25 mg/m² 极快速注射，第 1 天或第 1-3 天顺铂 75-80 mg/m² 滴注。'
  }
];
