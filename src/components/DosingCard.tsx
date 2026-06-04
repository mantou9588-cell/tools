import React from 'react';
import { DosingRecord, CalculationResult, Gender, BSAMethod, CreatinineUnit } from '../types';
import { CHEMO_REGIMENS, CHEMO_DRUGS } from '../data/chemoData';
import { Scale, Activity, RefreshCw, AlertTriangle, User, Eye, EyeOff } from 'lucide-react';

interface DosingCardProps {
  record: DosingRecord;
  calcResult: CalculationResult;
  onChange: (update: Partial<DosingRecord>) => void;
  onCopyToOther: () => void;
  otherRecordId: 'A' | 'B';
}

export const DosingCard: React.FC<DosingCardProps> = ({
  record,
  calcResult,
  onChange,
  onCopyToOther,
  otherRecordId
}) => {
  const currentRegimen = CHEMO_REGIMENS.find(r => r.id === record.selectedRegimenId);
  const activeDrugs = CHEMO_DRUGS.filter(d => currentRegimen?.drugIds.includes(d.id));

  const handlePatientPropChange = (field: keyof DosingRecord, value: any) => {
    onChange({ [field]: value });
  };

  const handleCustomDoseChange = (drugId: string, value: number) => {
    const updatedRates = { ...record.customDoseRates, [drugId]: value };
    onChange({ customDoseRates: updatedRates });
  };

  const resetDoseRate = (drugId: string) => {
    const updatedRates = { ...record.customDoseRates };
    delete updatedRates[drugId];
    onChange({ customDoseRates: updatedRates });
  };

  // Check if Carboplatin is active to warning about glomerular filtration cap (125)
  const hasCarboplatin = activeDrugs.some(d => d.id === 'carboplatin');
  const isGfrCapped = calcResult.gfr > 125 && hasCarboplatin;

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-full transiton-all duration-200 hover:shadow-md">
      {/* Header */}
      <div className={`px-6 py-4 flex items-center justify-between border-b ${
        record.id === 'A' 
          ? 'bg-gradient-to-r from-teal-50 to-emerald-50/30 border-teal-100' 
          : 'bg-gradient-to-r from-blue-50 to-indigo-50/30 border-blue-100'
      }`}>
        <div className="flex items-center gap-3">
          <span className={`flex items-center justify-center w-8 h-8 rounded-lg font-mono text-sm font-bold ${
            record.id === 'A' 
              ? 'bg-emerald-500 text-white shadow-emerald-100' 
              : 'bg-blue-600 text-white shadow-blue-100'
          }`}>
            {record.id}
          </span>
          <div>
            <h3 className="font-semibold text-slate-800 text-base">
              用药方案记录 {record.id}
            </h3>
            <p className="text-xs text-slate-400">
              {record.id === 'A' ? '作为基准或初次治疗' : '作为对比或调整方案'}
            </p>
          </div>
        </div>
        
        <button
          onClick={onCopyToOther}
          title={`将此侧(Record ${record.id})的完整参数复制并覆盖到另一侧(Record ${otherRecordId})`}
          className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          复制到 {otherRecordId} 侧
        </button>
      </div>

      <div className="p-6 space-y-6 flex-1 overflow-y-auto">
        {/* Section 1: Patient Information */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <User className="w-4 h-4 text-slate-500" />
            <h4 className="text-sm font-semibold text-slate-700">患者临床体征数据</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Name & Age */}
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">患者姓名 / 编码</label>
              <input
                type="text"
                value={record.patientName}
                onChange={(e) => handlePatientPropChange('patientName', e.target.value)}
                placeholder="例如：患者张"
                className="w-full px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all font-medium text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">年龄 (岁)</label>
              <input
                type="number"
                min="1"
                max="120"
                value={record.age || ''}
                onChange={(e) => handlePatientPropChange('age', parseInt(e.target.value) || 0)}
                className="w-full px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all font-mono font-medium text-slate-800"
              />
            </div>

            {/* Height & Weight */}
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">身高 (cm)</label>
              <input
                type="number"
                min="30"
                max="250"
                step="0.1"
                value={record.height || ''}
                onChange={(e) => handlePatientPropChange('height', parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all font-mono font-medium text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">体重 (kg)</label>
              <input
                type="number"
                min="1"
                max="200"
                step="0.1"
                value={record.weight || ''}
                onChange={(e) => handlePatientPropChange('weight', parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all font-mono font-medium text-slate-800"
              />
            </div>

            {/* Gender & BSA Method */}
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">性别</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handlePatientPropChange('gender', 'male')}
                  className={`flex-1 py-1 px-3 text-sm font-medium rounded-lg border transition-all cursor-pointer ${
                    record.gender === 'male'
                      ? 'bg-slate-900 border-slate-950 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  男
                </button>
                <button
                  type="button"
                  onClick={() => handlePatientPropChange('gender', 'female')}
                  className={`flex-1 py-1 px-3 text-sm font-medium rounded-lg border transition-all cursor-pointer ${
                    record.gender === 'female'
                      ? 'bg-slate-900 border-slate-950 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  女
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">BSA计算公式</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handlePatientPropChange('bsaMethod', 'mosteller')}
                  className={`flex-1 py-1 px-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                    record.bsaMethod === 'mosteller'
                      ? 'bg-slate-800 border-slate-900 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                  }`}
                  title="Mosteller公式：标准推荐，简便精确"
                >
                  Mosteller
                </button>
                <button
                  type="button"
                  onClick={() => handlePatientPropChange('bsaMethod', 'dubois')}
                  className={`flex-1 py-1 px-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                    record.bsaMethod === 'dubois'
                      ? 'bg-slate-800 border-slate-900 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
                  }`}
                  title="Du Bois公式：传统经典，计算较精确"
                >
                  Du Bois
                </button>
              </div>
            </div>

            {/* Serum Creatinine & Unit */}
            <div className="md:col-span-2 grid grid-cols-3 gap-2">
              <div className="col-span-2">
                <label className="block text-xs font-medium text-slate-500 mb-1" title="用于计算Cockcroft-Gault肌酐清除率(卡铂Calvert公式基础)">
                  血清肌酐 (Scr)
                </label>
                <input
                  type="number"
                  min="0.1"
                  max="1000"
                  step="0.01"
                  value={record.serumCreatinine || ''}
                  onChange={(e) => handlePatientPropChange('serumCreatinine', parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all font-mono font-medium text-slate-800"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">单位</label>
                <select
                  value={record.creatinineUnit}
                  onChange={(e) => handlePatientPropChange('creatinineUnit', e.target.value as CreatinineUnit)}
                  className="w-full px-2 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 font-medium text-slate-700 cursor-pointer"
                >
                  <option value="umol/L">μmol/L</option>
                  <option value="mg/dL">mg/dL</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Calculated Biological Indicators */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Scale className="w-3.5 h-3.5 text-indigo-500" />
              体表面积 (BSA)
            </div>
            <div className="text-xl font-bold font-mono text-slate-800">
              {calcResult.bsa > 0 ? `${calcResult.bsa} ` : '-- '}
              <span className="text-xs font-semibold text-slate-400 font-sans">m²</span>
            </div>
            <p className="text-[10px] text-slate-400">
              公式: {record.bsaMethod === 'mosteller' ? 'Mosteller 根号' : 'Du Bois 幂数'}
            </p>
          </div>

          <div className="space-y-1 relative">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500" title="Cockcroft-Gault公式测算的肌酐清除率(肾功)">
              <Activity className="w-3.5 h-3.5 text-teal-500" />
              内生肌酐清除率 (CrCl)
            </div>
            <div className="text-xl font-bold font-mono text-slate-800">
              {calcResult.gfr > 0 ? `${calcResult.gfr} ` : '-- '}
              <span className="text-xs font-semibold text-slate-400 font-sans">ml/min</span>
            </div>
            <p className="text-[10px] text-slate-400" title="即用于卡铂计算的GFR基础值">
              Cockcroft-Gault 公式
            </p>
            {isGfrCapped && (
              <div className="absolute -top-1 -right-1 bg-amber-50 text-amber-600 px-1.5 py-0.5 text-[9px] rounded font-semibold border border-amber-200 flex items-center gap-0.5 hover:cursor-help" title="卡铂Calvert公式规定: 为安全起见, 代入计算的GFR最大不应超过125 ml/min, 已自动限制">
                <AlertTriangle className="w-2.5 h-2.5" />已限定125
              </div>
            )}
          </div>
        </div>

        {/* Section 3: Regimen Selection */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-slate-700">化疗方案选择</label>
          <select
            value={record.selectedRegimenId}
            onChange={(e) => handlePatientPropChange('selectedRegimenId', e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 text-slate-700 font-medium cursor-pointer text-sm"
          >
            {CHEMO_REGIMENS.map((reg) => (
              <option key={reg.id} value={reg.id}>
                [{reg.type}] {reg.name}
              </option>
            ))}
          </select>
          {currentRegimen && (
            <p className="text-xs text-slate-500 bg-slate-50 p-2.5 rounded-lg leading-relaxed border border-slate-100">
              {currentRegimen.description}
            </p>
          )}
        </div>

        {/* Section 4: Active Drugs & Customization */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-slate-700">药物剂量调节</h4>
            <span className="text-[10px] font-medium text-slate-400">(点击输入自定义剂量系数)</span>
          </div>

          <div className="space-y-3">
            {activeDrugs.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-2">暂无匹配药物</p>
            ) : (
              activeDrugs.map((drug) => {
                const doseResult = calcResult.drugDoses.find(d => d.drugId === drug.id);
                const isCustom = record.customDoseRates[drug.id] !== undefined;
                const activeRate = isCustom ? record.customDoseRates[drug.id]! : drug.standardDoseRate;
                
                return (
                  <div key={drug.id} className="p-3.5 rounded-xl border border-slate-100 bg-gradient-to-br from-slate-50/50 to-slate-50/20 space-y-3.5">
                    {/* Drug top info */}
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-bold text-slate-800">{drug.name}</span>
                          <span className="text-[10px] font-medium text-indigo-500 bg-indigo-50 border border-indigo-100 px-1 py-0.2 rounded font-mono">
                            {drug.categoryLabel}
                          </span>
                        </div>
                        <p className="text-[10.5px] font-mono text-slate-400">{drug.englishName}</p>
                      </div>

                      {/* Calculated main big number */}
                      <div className="text-right">
                        <div className="text-lg font-extrabold font-mono text-slate-900">
                          {doseResult?.totalDose || '--'}
                          <span className="text-[11px] font-sans font-bold text-slate-500 ml-1">mg</span>
                        </div>
                        <p className="text-[9.5px] text-slate-400">总计算剂量</p>
                      </div>
                    </div>

                    {/* Dose Rate slider/customizer */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs text-slate-500">
                        <span>剂量系数（强度）:</span>
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            min={drug.safeRange.min / 2}
                            max={drug.safeRange.max * 2}
                            step="1"
                            value={activeRate}
                            onChange={(e) => {
                              const v = parseFloat(e.target.value) || 0;
                              handleCustomDoseChange(drug.id, v);
                            }}
                            className="w-16 px-1.5 py-0.5 text-center font-mono font-bold text-indigo-600 bg-indigo-50/50 border border-indigo-100 rounded-md focus:outline-none focus:ring-1 focus:ring-indigo-300 text-xs"
                          />
                          <span className="font-semibold text-[10.5px] text-slate-400">
                            {drug.doseUnit}
                          </span>
                          {isCustom && (
                            <button
                              onClick={() => resetDoseRate(drug.id)}
                              className="text-[10px] text-red-500 font-semibold border border-red-200 bg-red-50 hover:bg-red-100 rounded px-1.5 py-0.3 cursor-pointer ml-1"
                              title="重置为临床指南标准推荐剂量"
                            >
                              恢复推荐
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-slate-400 font-mono">{drug.safeRange.min}</span>
                        <input
                          type="range"
                          min={Math.floor(drug.safeRange.min * 0.75)}
                          max={Math.floor(drug.safeRange.max * 1.25)}
                          step={drug.doseUnit === 'AUC' ? '0.1' : '5'}
                          value={activeRate}
                          onChange={(e) => handleCustomDoseChange(drug.id, parseFloat(e.target.value))}
                          className="flex-1 accent-indigo-600 h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                        />
                        <span className="text-[10px] text-slate-400 font-mono">{drug.safeRange.max}</span>
                      </div>
                      
                      <div className="flex justify-between items-center text-[10px] text-slate-400">
                        <span>标准指南推荐: <strong className="text-slate-500">{drug.standardDoseRate} {drug.doseUnit}</strong></span>
                        <span>临床安全范围: <span className="font-mono">{drug.safeRange.min} ~ {drug.safeRange.max}</span></span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Section 5: Customized Clinician Notes */}
        <div className="space-y-1.5 pt-2">
          <label className="block text-sm font-semibold text-slate-700">方案个性化备注</label>
          <textarea
            value={record.notes}
            onChange={(e) => handlePatientPropChange('notes', e.target.value)}
            placeholder="如：患者伴轻度周围神经病变，主治医生指导下做10%常规减量疗程..."
            rows={2}
            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 text-slate-700"
          />
        </div>
      </div>
    </div>
  );
};
