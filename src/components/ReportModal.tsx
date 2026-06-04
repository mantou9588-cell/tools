import React from 'react';
import { DosingRecord, CalculationResult } from '../types';
import { CHEMO_DRUGS, CHEMO_REGIMENS } from '../data/chemoData';
import { Printer, X, FileText, Check, ShieldAlert, Award } from 'lucide-react';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  recordA: DosingRecord;
  calcA: CalculationResult;
  recordB: DosingRecord;
  calcB: CalculationResult;
}

export const ReportModal: React.FC<ReportModalProps> = ({
  isOpen,
  onClose,
  recordA,
  calcA,
  recordB,
  calcB
}) => {
  if (!isOpen) return null;

  const regimenA = CHEMO_REGIMENS.find(r => r.id === recordA.selectedRegimenId);
  const regimenB = CHEMO_REGIMENS.find(r => r.id === recordB.selectedRegimenId);
  const currentDate = new Date().toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const involvedDrugIds = Array.from(new Set([
    ...(regimenA?.drugIds || []),
    ...(regimenB?.drugIds || [])
  ]));

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
      {/* Container Card */}
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-8 max-h-[90vh]">
        
        {/* Top Control Header - Hidden in Print */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-b border-slate-100 print:hidden shrink-0">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-600" />
            <h3 className="text-base font-bold text-slate-800">
              预览 & 生成 PDF 临床报表
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 text-white rounded-xl font-medium text-sm shadow-md shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              打印 / 导出为 PDF
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 bg-white border border-slate-200 hover:text-slate-600 active:scale-95 rounded-xl transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable/Save Area */}
        <div 
          id="printable-area" 
          className="flex-1 overflow-y-auto p-8 font-sans text-slate-800 max-w-[210mm] mx-auto w-full bg-white print:p-0 print:overflow-visible print:max-w-none"
        >
          {/* Print Styles Injection */}
          <style dangerouslySetInnerHTML={{__html: `
            @media print {
              body {
                background: white;
                color: black;
              }
              body * {
                visibility: hidden;
              }
              #printable-area, #printable-area * {
                visibility: visible;
              }
              #printable-area {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                background: white;
                padding: 0px !important;
                margin: 0px !important;
              }
              .print-no-break {
                page-break-inside: avoid;
              }
              .print-shadow-none {
                box-shadow: none !important;
                border: 1px solid #e2e8f0 !important;
              }
            }
          `}} />

          {/* Clinical Header */}
          <div className="border-b-4 border-slate-900 pb-5 mb-6 text-center relative">
            <div className="absolute top-0 left-0 text-[10px] text-slate-400 font-mono flex items-center gap-1">
              <Award className="w-4.5 h-4.5 text-indigo-500" /> ONCO-DOSE SYSTEM
            </div>
            <div className="absolute top-0 right-0 text-[10px] text-slate-400 font-mono">
              报表编码：OD-{Math.floor(100000 + Math.random() * 900000)}
            </div>

            <h1 className="text-2xl font-black text-slate-900 tracking-tight mt-3 mb-1">
              肺癌化疗剂量精准对比计算报告单
            </h1>
            <p className="text-xs uppercase tracking-wider text-slate-500 font-bold">
              LUNG CANCER CHEMOTHERAPY DOSING CONTRAST & DECISION REPORT
            </p>
          </div>

          {/* Basic Clinical Information */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Record A Patient Details */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-150 print-shadow-none">
              <div className="flex items-center justify-between border-b pb-1.5 mb-2.5 border-slate-200">
                <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded">方案 A 临床体征</span>
                <span className="text-[10px] font-mono text-slate-400">BSA: {recordA.bsaMethod === 'mosteller' ? 'Mosteller' : 'Du Bois'}</span>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                <div>姓名/病床：<strong className="text-slate-800">{recordA.patientName || '未命名'}</strong></div>
                <div>年龄/性别：<strong className="text-slate-800">{recordA.age}岁 / {recordA.gender === 'male' ? '男' : '女'}</strong></div>
                <div className="mt-1">身材参数：<strong className="text-slate-800 font-mono">{recordA.height}cm / {recordA.weight}kg</strong></div>
                <div className="mt-1">体表面积 (BSA)：<strong className="text-indigo-600 font-bold font-mono">{calcA.bsa} m²</strong></div>
                <div className="col-span-2 mt-1 border-t border-slate-200 pt-1 flex justify-between">
                  <span>血清肌酐(Scr)：<strong className="text-slate-800 font-mono">{recordA.serumCreatinine} {recordA.creatinineUnit}</strong></span>
                  <span>肌酐清除率(CrCl)：<strong className="text-emerald-600 font-bold font-mono">{calcA.gfr} ml/min</strong></span>
                </div>
              </div>
            </div>

            {/* Record B Patient Details */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-150 print-shadow-none">
              <div className="flex items-center justify-between border-b pb-1.5 mb-2.5 border-slate-200">
                <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">方案 B 临床体征</span>
                <span className="text-[10px] font-mono text-slate-400">BSA: {recordB.bsaMethod === 'mosteller' ? 'Mosteller' : 'Du Bois'}</span>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                <div>姓名/病床：<strong className="text-slate-800">{recordB.patientName || '未命名'}</strong></div>
                <div>年龄/性别：<strong className="text-slate-800">{recordB.age}岁 / {recordB.gender === 'male' ? '男' : '女'}</strong></div>
                <div className="mt-1">身材参数：<strong className="text-slate-800 font-mono">{recordB.height}cm / {recordB.weight}kg</strong></div>
                <div className="mt-1">体表面积 (BSA)：<strong className="text-indigo-600 font-bold font-mono">{calcB.bsa} m²</strong></div>
                <div className="col-span-2 mt-1 border-t border-slate-200 pt-1 flex justify-between">
                  <span>血清肌酐(Scr)：<strong className="text-slate-800 font-mono">{recordB.serumCreatinine} {recordB.creatinineUnit}</strong></span>
                  <span>肌酐清除率(CrCl)：<strong className="text-emerald-600 font-bold font-mono">{calcB.gfr} ml/min</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Regimen Schema Differences */}
          <div className="mb-6 p-4 bg-indigo-50/20 border border-indigo-100 rounded-xl print-shadow-none">
            <h3 className="text-xs font-bold text-indigo-900 border-b border-indigo-100/50 pb-1.5 mb-2">
              两方案治疗化疗方案比对
            </h3>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="font-bold text-teal-800">A 方案：</span>
                <span className="font-semibold text-slate-700">{regimenA?.name} ({regimenA?.englishName})</span>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed italic">{regimenA?.recommendedCycle}</p>
              </div>
              <div>
                <span className="font-bold text-blue-800">B 方案：</span>
                <span className="font-semibold text-slate-700">{regimenB?.name} ({regimenB?.englishName})</span>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed italic">{regimenB?.recommendedCycle}</p>
              </div>
            </div>
          </div>

          {/* Dosing Calculation and Contrast Table */}
          <div className="mb-6">
            <h3 className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2">
              化疗药物剂量精密计算及调节变动表 (Dosing & Tweak Details)
            </h3>
            <table className="w-full border-collapse border border-slate-200 text-left text-xs">
              <thead>
                <tr className="bg-slate-100 text-slate-700 font-bold">
                  <th className="border border-slate-200 p-2.5">药物名称 / 英文名</th>
                  <th className="border border-slate-200 p-2.5">类别</th>
                  <th className="border border-slate-200 p-2.5 bg-teal-50/40 text-teal-800">方案 A 算定总量</th>
                  <th className="border border-slate-200 p-2.5 bg-blue-50/40 text-blue-800">方案 B 算定总量</th>
                  <th className="border border-slate-200 p-2.5">剂量净变动数值 & 变幅</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                {involvedDrugIds.map((drugId) => {
                  const drug = CHEMO_DRUGS.find(d => d.id === drugId);
                  const doseA = calcA.drugDoses.find(d => d.drugId === drugId);
                  const doseB = calcB.drugDoses.find(d => d.drugId === drugId);
                  
                  const inA = !!(regimenA?.drugIds.includes(drugId));
                  const inB = !!(regimenB?.drugIds.includes(drugId));

                  const diff = inA && inB && doseA && doseB ? (doseB.totalDose - doseA.totalDose) : 0;
                  const pct = inA && inB && doseA && doseB && doseA.totalDose > 0 ? (((doseB.totalDose - doseA.totalDose) / doseA.totalDose) * 100) : 0;

                  return (
                    <tr key={drugId} className="hover:bg-slate-50/40">
                      <td className="border border-slate-200 p-2.5">
                        <strong className="text-slate-800 text-[13px]">{drug?.name}</strong>
                        <div className="text-[10px] text-slate-400 font-mono">{drug?.englishName}</div>
                      </td>
                      <td className="border border-slate-200 p-2.5 text-slate-500">
                        {drug?.categoryLabel}
                      </td>
                      <td className="border border-slate-200 p-2.5 bg-teal-50/10">
                        {inA && doseA ? (
                          <div>
                            <span className="font-bold font-mono text-teal-900 text-sm">{doseA.totalDose} mg</span>
                            <div className="text-[9.5px] text-slate-400">
                              (计算系数: {doseA.doseRate} {doseA.originalUnit})
                            </div>
                          </div>
                        ) : (
                          <span className="text-slate-400 italic">不用此药</span>
                        )}
                      </td>
                      <td className="border border-slate-200 p-2.5 bg-blue-50/10">
                        {inB && doseB ? (
                          <div>
                            <span className="font-bold font-mono text-blue-900 text-sm">{doseB.totalDose} mg</span>
                            <div className="text-[9.5px] text-slate-400">
                              (计算系数: {doseB.doseRate} {doseB.originalUnit})
                            </div>
                          </div>
                        ) : (
                          <span className="text-slate-400 italic">不用此药</span>
                        )}
                      </td>
                      <td className="border border-slate-200 p-2.5 font-bold font-mono">
                        {inA && inB ? (
                          <span>
                            {diff === 0 ? '0.0 mg' : `${diff > 0 ? '+' : ''}${diff.toFixed(1)} mg`}
                            <div className="text-[9.5px] font-normal text-slate-500">
                              幅度: {diff === 0 ? '0.0%' : `${diff > 0 ? '+' : ''}${pct.toFixed(1)}%`}
                            </div>
                          </span>
                        ) : inA ? (
                          <span className="text-rose-600 bg-rose-50 px-1 py-0.5 rounded text-[10px] font-sans">A单用 (B停药)</span>
                        ) : inB ? (
                          <span className="text-blue-600 bg-blue-50 px-1 py-0.5 rounded text-[10px] font-sans">B单用 (B新增)</span>
                        ) : (
                          '--'
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Personal clinician adjustment remarks */}
          {(recordA.notes || recordB.notes) && (
            <div className="mb-6 grid grid-cols-2 gap-4 text-xs print-no-break">
              <div>
                <strong className="text-teal-800 block mb-0.5">※ 方案 A 医生手书备注：</strong>
                <p className="bg-slate-50 p-2 border border-slate-200 rounded leading-relaxed text-slate-600 min-h-[40px]">
                  {recordA.notes || '无个性化补注备注。'}
                </p>
              </div>
              <div>
                <strong className="text-blue-800 block mb-0.5">※ 方案 B 医生手书备注：</strong>
                <p className="bg-slate-50 p-2 border border-slate-200 rounded leading-relaxed text-slate-600 min-h-[40px]">
                  {recordB.notes || '无个性化补注备注。'}
                </p>
              </div>
            </div>
          )}

          {/* Pre-medication instructions */}
          <div className="mb-6 p-4 bg-amber-50/30 border border-amber-100 rounded-xl print-no-break text-[11px] print-shadow-none">
            <div className="flex items-center gap-1.5 text-amber-900 border-b border-amber-100/50 pb-1.5 mb-2 font-bold">
              <Check className="w-4 h-4 text-amber-600" />
              非常关键：化疗前预处理(Pre-medication) 及 护疗指南
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3">
              {involvedDrugIds.map(drugId => {
                const drug = CHEMO_DRUGS.find(d => d.id === drugId);
                if (!drug || !drug.premedication.length) return null;

                return (
                  <div key={drugId} className="space-y-1">
                    <span className="font-bold text-amber-800">{drug.name} 的预先给药规范:</span>
                    <ul className="list-disc list-inside space-y-0.5 text-slate-600 leading-relaxed pl-1">
                      {drug.premedication.map((p, idx) => (
                        <li key={idx} className="marker:text-amber-500">{p}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contraindications & monitoring Checklist */}
          <div className="mb-6 p-4 bg-rose-50/20 border border-rose-100 rounded-xl print-no-break text-[11px] print-shadow-none">
            <div className="flex items-center gap-1.5 text-rose-900 border-b border-rose-100/40 pb-1.5 mb-2 font-bold">
              <ShieldAlert className="w-4 h-4 text-rose-600" />
              用药警戒红线：禁忌事项 与 临床生化监护指标
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3">
              {involvedDrugIds.map(drugId => {
                const drug = CHEMO_DRUGS.find(d => d.id === drugId);
                if (!drug) return null;

                return (
                  <div key={drugId} className="space-y-1 bg-white/40 p-2 rounded">
                    <span className="font-bold text-rose-900">{drug.name} 的安全限制:</span>
                    <div className="text-slate-600 space-y-1 leading-relaxed">
                      <p><strong className="text-rose-700/80">禁忌:</strong> {drug.contraindications.join('；')}</p>
                      <p><strong className="text-indigo-700/80">核心监护:</strong> {drug.monitoring.join('；')}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Clinician Authentication Signature Area */}
          <div className="mt-8 border-t border-slate-300 pt-6 print-no-break">
            <div className="grid grid-cols-3 gap-4 text-xs text-slate-500">
              <div className="space-y-4">
                <p>计算审核软件：<strong className="text-slate-700">肺癌化疗剂量精准计算系统 (v1.0)</strong></p>
                <p>生成日期/时间：<strong className="text-slate-700">{currentDate}</strong></p>
              </div>
              <div className="space-y-6 text-center border-l border-slate-200">
                <p>主治医师（签字）：___________________</p>
                <p>生效执行日期：____ 年 ___ 月 ___ 日</p>
              </div>
              <div className="space-y-6 text-center border-l border-slate-200">
                <p>审验临床药师（签字）：___________________</p>
                <p>医院/科室备案：[ 肿瘤内科 ]</p>
              </div>
            </div>
          </div>

          {/* Legal Disclaimer */}
          <div className="mt-8 text-[10px] text-slate-400 leading-relaxed text-center border-t border-slate-100 pt-3">
            注：本计算报告由系统依据发表的肿瘤化疗临床指南（如 CSCO 肺癌诊疗指南、NCCN 指南）提供公式辅助，所有算定剂量必须经由具备独立资质的主治医师以及临床药学专家双重人工核查、并签字后方可付诸核实执行。
          </div>
        </div>
      </div>
    </div>
  );
};
