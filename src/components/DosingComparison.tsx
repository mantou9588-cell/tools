import React from 'react';
import { DosingRecord, CalculationResult } from '../types';
import { CHEMO_DRUGS, CHEMO_REGIMENS } from '../data/chemoData';
import { GitCompare, Calendar, Ban, HelpCircle, ShieldAlert, CheckCircle2, ChevronRight, Activity, Percent } from 'lucide-react';

interface DosingComparisonProps {
  recordA: DosingRecord;
  calcA: CalculationResult;
  recordB: DosingRecord;
  calcB: CalculationResult;
}

export const DosingComparison: React.FC<DosingComparisonProps> = ({
  recordA,
  calcA,
  recordB,
  calcB
}) => {
  const regimenA = CHEMO_REGIMENS.find(r => r.id === recordA.selectedRegimenId);
  const regimenB = CHEMO_REGIMENS.find(r => r.id === recordB.selectedRegimenId);

  // Collect all unique drug IDs involved in either Record A or Record B
  const involvedDrugIds = Array.from(new Set([
    ...(regimenA?.drugIds || []),
    ...(regimenB?.drugIds || [])
  ]));

  // Helper to compute percentage change
  const getPercentageChange = (valA: number, valB: number) => {
    if (valA === 0) return 0;
    return parseFloat((((valB - valA) / valA) * 100).toFixed(1));
  };

  const getDeltaBadge = (diff: number, pct: number, isDecreaseBetter = false) => {
    if (diff === 0) {
      return (
        <span className="text-xs text-slate-500 font-mono font-medium">无变化 (0.0%)</span>
      );
    }
    const isDecrease = diff < 0;
    const absDiff = Math.abs(diff).toFixed(1);
    const absPct = Math.abs(pct).toFixed(1);

    if (isDecrease) {
      return (
        <span className="inline-flex items-center gap-0.5 text-xs text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded font-mono font-semibold">
          ↓ -{absDiff} ({absPct}%)
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center gap-0.5 text-xs text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded font-mono font-semibold">
          ↑ +{absDiff} ({absPct}%)
        </span>
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Side-by-Side KPI indicators comparing A vs B */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4 border-b border-slate-50 pb-3">
          <GitCompare className="w-5 h-5 text-indigo-500" />
          <h3 className="font-bold text-slate-800 text-base">方案调整数值对比 (A vs B)</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* BSA comparison */}
          <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-100 space-y-2">
            <span className="text-xs text-slate-400 font-medium block">体表面积 (BSA) 对比</span>
            <div className="flex justify-between items-baseline">
              <div className="space-y-0.5">
                <p className="text-[10px] text-slate-400">方案 A: <strong className="text-slate-600 font-mono">{calcA.bsa} m²</strong></p>
                <p className="text-[10px] text-slate-400">方案 B: <strong className="text-slate-600 font-mono">{calcB.bsa} m²</strong></p>
              </div>
              <div className="text-right">
                <span className="block text-sm font-extrabold text-slate-700 font-mono">
                  {(calcB.bsa - calcA.bsa).toFixed(3)} m²
                </span>
                {getDeltaBadge(
                  calcB.bsa - calcA.bsa,
                  getPercentageChange(calcA.bsa, calcB.bsa)
                )}
              </div>
            </div>
          </div>

          {/* GFR comparison */}
          <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-100 space-y-2">
            <span className="text-xs text-slate-400 font-medium block">肾小球清除率 (CrCl GFR) 对比</span>
            <div className="flex justify-between items-baseline">
              <div className="space-y-0.5">
                <p className="text-[10px] text-slate-400">方案 A: <strong className="text-slate-600 font-mono">{calcA.gfr} ml/min</strong></p>
                <p className="text-[10px] text-slate-400">方案 B: <strong className="text-slate-600 font-mono">{calcB.gfr} ml/min</strong></p>
              </div>
              <div className="text-right">
                <span className="block text-sm font-extrabold text-slate-700 font-mono">
                  {(calcB.gfr - calcA.gfr).toFixed(1)}
                </span>
                {getDeltaBadge(
                  calcB.gfr - calcA.gfr,
                  getPercentageChange(calcA.gfr, calcB.gfr)
                )}
              </div>
            </div>
          </div>

          {/* Core Regimen comparison title */}
          <div className="p-4 bg-indigo-50/30 rounded-xl border border-indigo-50 space-y-2 flex flex-col justify-center">
            <span className="text-xs text-indigo-500 font-bold block">治疗化疗方案变更</span>
            <div className="space-y-1">
              <div className="flex items-center gap-1">
                <span className="text-[10px] bg-emerald-500 text-white font-bold h-4 w-4 flex items-center justify-center rounded font-mono">A</span>
                <span className="text-xs font-semibold text-slate-700 truncate max-w-[200px]" title={regimenA?.name}>{regimenA?.name}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-[10px] bg-blue-600 text-white font-bold h-4 w-4 flex items-center justify-center rounded font-mono">B</span>
                <span className="text-xs font-semibold text-slate-700 truncate max-w-[200px]" title={regimenB?.name}>{regimenB?.name}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Drug dosage details side-by-side table */}
        <div className="mt-6 overflow-hidden border border-slate-100 rounded-xl">
          <table className="min-w-full divide-y divide-slate-100 text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs font-semibold">
              <tr>
                <th className="px-4 py-3">进行对比的化疗药物</th>
                <th className="px-4 py-3 text-emerald-600 border-l border-slate-100">方案 A 剂量</th>
                <th className="px-4 py-3 text-blue-600 border-l border-slate-100">方案 B 剂量</th>
                <th className="px-4 py-3 border-l border-slate-100">剂量差异量 / 变动比率</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
              {involvedDrugIds.map((drugId) => {
                const drugInfo = CHEMO_DRUGS.find(d => d.id === drugId);
                const doseA = calcA.drugDoses.find(d => d.drugId === drugId);
                const doseB = calcB.drugDoses.find(d => d.drugId === drugId);

                const inA = !!(regimenA?.drugIds.includes(drugId));
                const inB = !!(regimenB?.drugIds.includes(drugId));

                return (
                  <tr key={drugId} className="hover:bg-slate-50/20 transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-800">{drugInfo?.name}</div>
                      <div className="text-[10.5px] font-mono text-slate-400">{drugInfo?.englishName}</div>
                    </td>
                    
                    {/* Dose A column */}
                    <td className="px-4 py-3 border-l border-slate-100 bg-emerald-50/5">
                      {inA && doseA ? (
                        <div className="space-y-0.5">
                          <span className="font-bold font-mono text-slate-700">{doseA.totalDose} mg</span>
                          <span className="block text-[10px] text-slate-400">
                            系数: {doseA.doseRate} {doseA.originalUnit}
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400 italic">不用此药</span>
                      )}
                    </td>

                    {/* Dose B column */}
                    <td className="px-4 py-3 border-l border-slate-100 bg-blue-50/5">
                      {inB && doseB ? (
                        <div className="space-y-0.5">
                          <span className="font-bold font-mono text-slate-700">{doseB.totalDose} mg</span>
                          <span className="block text-[10px] text-slate-400">
                            系数: {doseB.doseRate} {doseB.originalUnit}
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400 italic">不用此药</span>
                      )}
                    </td>

                    {/* Dose difference */}
                    <td className="px-4 py-3 border-l border-slate-100">
                      {inA && inB && doseA && doseB ? (
                        <div className="space-y-0.5">
                          <span className="font-bold font-mono text-slate-700 block">
                            {(doseB.totalDose - doseA.totalDose).toFixed(1)} mg
                          </span>
                          {getDeltaBadge(
                            doseB.totalDose - doseA.totalDose,
                            getPercentageChange(doseA.totalDose, doseB.totalDose)
                          )}
                        </div>
                      ) : inA ? (
                        <span className="text-xs text-rose-500 bg-rose-50 px-2 py-0.5 rounded font-medium">B 方案中已停用</span>
                      ) : inB ? (
                        <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded font-medium">B 方案中新增</span>
                      ) : (
                        parseFloat('0').toFixed(1)
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. Advanced Clinical Information Grid: Dosing Intervals & Contraindications */}
      <div>
        <h3 className="font-bold text-slate-800 text-lg mb-4 flex items-center gap-2">
          <ChevronRight className="w-5 h-5 text-blue-600" />
          两方案化疗药临床给药路径与禁忌安全卡
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card for Regimen A */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-50 pb-3">
              <span className="font-bold font-mono text-xs bg-emerald-500 text-white rounded px-1.5 py-0.5">A</span>
              <h4 className="font-bold text-slate-800 text-sm">
                [{regimenA?.name}] 临床给药指南
              </h4>
            </div>

            <div className="space-y-4">
              {regimenA?.drugIds.map(drugId => {
                const drug = CHEMO_DRUGS.find(d => d.id === drugId);
                if (!drug) return null;
                const calcDose = calcA.drugDoses.find(d => d.drugId === drugId);

                return (
                  <div key={drugId} className="space-y-2 bg-slate-50/50 p-3.5 rounded-xl border border-slate-100">
                    <div className="flex justify-between items-center border-b border-dashed border-slate-200 pb-1.5 mb-1.5">
                      <span className="font-extrabold text-sm text-slate-700">{drug.name} <span className="font-normal text-xs text-slate-400">({drug.englishName})</span></span>
                      <span className="font-bold font-mono text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                        总给药量: {calcDose?.totalDose || '--'} mg
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2 text-xs text-slate-600">
                      <div>
                        <strong className="text-slate-500 block">给药间隔 & 周期规律:</strong>
                        <div className="flex items-center gap-1 text-slate-700 font-medium">
                          <Calendar className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                          {drug.interval}
                        </div>
                      </div>
                      <div className="mt-1">
                        <strong className="text-slate-500 block">稀释/配注法:</strong>
                        <p className="text-slate-700 leading-relaxed font-mono text-[11px] bg-white p-1.5 rounded border border-slate-100">{drug.dilution}</p>
                      </div>
                      <div className="mt-1">
                        <strong className="text-slate-500 block">给药路径/滴速:</strong>
                        <p className="text-slate-700 leading-relaxed">{drug.administration}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Card for Regimen B */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-50 pb-3">
              <span className="font-bold font-mono text-xs bg-blue-600 text-white rounded px-1.5 py-0.5">B</span>
              <h4 className="font-bold text-slate-800 text-sm">
                [{regimenB?.name}] 临床给药指南
              </h4>
            </div>

            <div className="space-y-4">
              {regimenB?.drugIds.map(drugId => {
                const drug = CHEMO_DRUGS.find(d => d.id === drugId);
                if (!drug) return null;
                const calcDose = calcB.drugDoses.find(d => d.drugId === drugId);

                return (
                  <div key={drugId} className="space-y-2 bg-slate-50/50 p-3.5 rounded-xl border border-slate-100">
                    <div className="flex justify-between items-center border-b border-dashed border-slate-200 pb-1.5 mb-1.5">
                      <span className="font-extrabold text-sm text-slate-700">{drug.name} <span className="font-normal text-xs text-slate-400">({drug.englishName})</span></span>
                      <span className="font-bold font-mono text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                        总给药量: {calcDose?.totalDose || '--'} mg
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2 text-xs text-slate-600">
                      <div>
                        <strong className="text-slate-500 block">给药间隔 & 周期规律:</strong>
                        <div className="flex items-center gap-1 text-slate-700 font-medium">
                          <Calendar className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                          {drug.interval}
                        </div>
                      </div>
                      <div className="mt-1">
                        <strong className="text-slate-500 block">稀释/配注法:</strong>
                        <p className="text-slate-700 leading-relaxed font-mono text-[11px] bg-white p-1.5 rounded border border-slate-100">{drug.dilution}</p>
                      </div>
                      <div className="mt-1">
                        <strong className="text-slate-500 block">给药路径/滴速:</strong>
                        <p className="text-slate-700 leading-relaxed">{drug.administration}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Safety Warnings and Pre-medications Accordion/List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pre-medication protocols */}
        <div className="bg-amber-50/50 rounded-2xl border border-amber-100/60 p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-amber-100 pb-2">
            <CheckCircle2 className="w-5 h-5 text-amber-600" />
            <h4 className="font-extrabold text-amber-900 text-sm">必须要做的：化疗前预处理（Pre-medication）</h4>
          </div>
          
          <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
            {involvedDrugIds.map(drugId => {
              const drug = CHEMO_DRUGS.find(d => d.id === drugId);
              if (!drug || !drug.premedication.length) return null;

              return (
                <div key={drugId} className="space-y-1">
                  <span className="text-xs font-bold text-amber-800">{drug.name} 预处理：</span>
                  <ul className="space-y-1 text-xs text-amber-800/80 list-disc list-inside bg-white/40 p-2.5 rounded-lg border border-amber-100/40">
                    {drug.premedication.map((item, idx) => (
                      <li key={idx} className="leading-relaxed">{item}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clinical Contraindications & Monitoring */}
        <div className="bg-rose-50/40 rounded-2xl border border-rose-100/60 p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-rose-100 pb-2">
            <ShieldAlert className="w-5 h-5 text-rose-600" />
            <h4 className="font-extrabold text-rose-900 text-sm">切记红线：用药禁忌与不良反应监控</h4>
          </div>

          <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
            {involvedDrugIds.map(drugId => {
              const drug = CHEMO_DRUGS.find(d => d.id === drugId);
              if (!drug) return null;

              return (
                <div key={drugId} className="space-y-1.5 p-2.5 bg-white/50 border border-rose-100/40 rounded-lg">
                  <div className="flex justify-between text-xs font-bold text-rose-900 border-b border-rose-100/30 pb-1">
                    <span>{drug.name} ({drug.englishName})</span>
                    <span className="text-[10px] text-rose-500 font-bold bg-rose-50 px-1 rounded flex items-center gap-0.5">
                      <Ban className="w-2.5 h-2.5" /> 禁忌审查
                    </span>
                  </div>

                  <div className="space-y-1.5 text-[11px] leading-relaxed">
                    <div>
                      <span className="text-rose-700/80 font-bold block">🚨 绝对临床禁忌:</span>
                      <ul className="list-disc list-inside text-rose-800/70 space-y-0.5">
                        {drug.contraindications.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <span className="text-indigo-800/80 font-bold block">🩺 临床专项监测监控:</span>
                      <ul className="list-disc list-inside text-indigo-900/70 space-y-0.5">
                        {drug.monitoring.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
