/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DosingRecord } from './types';
import { DosingCard } from './components/DosingCard';
import { DosingComparison } from './components/DosingComparison';
import { ReportModal } from './components/ReportModal';
import { calculateDoses } from './utils/calc';
import { 
  GitCompare, 
  Sparkles, 
  Info, 
  ArrowLeftRight, 
  ClipboardCopy, 
  FileText, 
  Layers,
  HeartPulse,
  Activity
} from 'lucide-react';

// Coherent high-fidelity simulation states representing weight loss & renal decline (Cisplatin -> Carboplatin)
const SIMULATION_RECORD_A: DosingRecord = {
  id: 'A',
  patientName: '张建国 (腺癌IV期)',
  age: 62,
  gender: 'male',
  height: 170,
  weight: 68.0,
  bsaMethod: 'mosteller',
  serumCreatinine: 85,
  creatinineUnit: 'umol/L',
  selectedRegimenId: 'AP_pemetrexed_cisplatin',
  customDoseRates: {}, // uses guidelines default
  notes: '第1疗程基准数据：患者肾小球清除率(CrCl)在 87 ml/min 水平，肾功理想，故安全足量给予培美他塞+顺铂。'
};

const SIMULATION_RECORD_B: DosingRecord = {
  id: 'B',
  patientName: '张建国 (腺癌IV期)',
  age: 62,
  gender: 'male',
  height: 170,
  weight: 64.0, // Weight dropped by 4kg
  bsaMethod: 'mosteller',
  serumCreatinine: 110, // Creatinine climbed to 110 (renal impairment risk)
  creatinineUnit: 'umol/L',
  selectedRegimenId: 'AC_pemetrexed_carboplatin', // Switched to Carboplatin!
  customDoseRates: { carboplatin: 5 }, // Target AUC 5
  notes: '第2疗程调整：患者本周期肾功能减退，CrCl 降至 59.8 ml/min，不宜耐受顺铂大剂量水化及肾毒，调整为 AC (培美+卡铂AUC=5) 方案治疗。因近期体重下降，重新校准剂量系数。'
};

const DEFAULT_RECORD_A: DosingRecord = {
  id: 'A',
  patientName: '患者张',
  age: 55,
  gender: 'male',
  height: 175,
  weight: 70,
  bsaMethod: 'mosteller',
  serumCreatinine: 80,
  creatinineUnit: 'umol/L',
  selectedRegimenId: 'AP_pemetrexed_cisplatin',
  customDoseRates: {},
  notes: ''
};

const DEFAULT_RECORD_B: DosingRecord = {
  id: 'B',
  patientName: '患者张',
  age: 55,
  gender: 'male',
  height: 175,
  weight: 70,
  bsaMethod: 'mosteller',
  serumCreatinine: 80,
  creatinineUnit: 'umol/L',
  selectedRegimenId: 'AP_pemetrexed_cisplatin',
  customDoseRates: {},
  notes: ''
};

export default function App() {
  const [recordA, setRecordA] = useState<DosingRecord>(SIMULATION_RECORD_A);
  const [recordB, setRecordB] = useState<DosingRecord>(SIMULATION_RECORD_B);
  const [isReportOpen, setIsReportOpen] = useState(false);

  const calcA = calculateDoses(recordA);
  const calcB = calculateDoses(recordB);

  // Sync basic symptoms from A to B
  const handleSyncAtoB = () => {
    setRecordB(prev => ({
      ...prev,
      patientName: recordA.patientName,
      age: recordA.age,
      gender: recordA.gender,
      height: recordA.height,
      weight: recordA.weight,
      bsaMethod: recordA.bsaMethod,
      serumCreatinine: recordA.serumCreatinine,
      creatinineUnit: recordA.creatinineUnit,
    }));
  };

  // Sync basic symptoms from B to A
  const handleSyncBtoA = () => {
    setRecordA(prev => ({
      ...prev,
      patientName: recordB.patientName,
      age: recordB.age,
      gender: recordB.gender,
      height: recordB.height,
      weight: recordB.weight,
      bsaMethod: recordB.bsaMethod,
      serumCreatinine: recordB.serumCreatinine,
      creatinineUnit: recordB.creatinineUnit,
    }));
  };

  // Swap entire A and B records
  const handleSwapRecords = () => {
    const tempA = { ...recordA, id: 'B' as const };
    const tempB = { ...recordB, id: 'A' as const };
    setRecordA(tempB);
    setRecordB(tempA);
  };

  // Load standard clinical simulation
  const handleLoadSimulation = () => {
    setRecordA(SIMULATION_RECORD_A);
    setRecordB(SIMULATION_RECORD_B);
  };

  // Load blank slate params
  const handleLoadClearSlate = () => {
    setRecordA(DEFAULT_RECORD_A);
    setRecordB(DEFAULT_RECORD_B);
  };

  return (
    <div className="min-h-screen bg-slate-50/40 text-slate-800 flex flex-col selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* 2. Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-600 text-white rounded-2xl shadow-indigo-100 shadow-md">
            <HeartPulse className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-black text-slate-900 tracking-tight">OncoDose</h1>
              <span className="text-[10px] bg-emerald-500/10 text-emerald-600 px-1.5 py-0.5 rounded-full font-bold border border-emerald-500/20 flex items-center gap-0.5">
                <Activity className="w-2.5 h-2.5" /> 临床版 v1.0
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">肺癌化疗药物剂量精准计算与比对决策系统</p>
          </div>
        </div>

        {/* Action Controls Toolbar */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleLoadSimulation}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-150 rounded-xl transition-all cursor-pointer"
            title="加载默认真实模拟场景（肾功能减损时的化疗策略调整）"
          >
            <Sparkles className="w-3.5 h-3.5" />
            例诊模拟 (顺铂换卡铂)
          </button>
          
          <button
            onClick={handleLoadClearSlate}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl transition-all cursor-pointer"
          >
            全新患者计算
          </button>

          <div className="h-4 w-px bg-slate-200" />

          <button
            onClick={handleSwapRecords}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-all shadow-sm cursor-pointer"
            title="互换左右侧记录配方，利于重新分配比对次序"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            互换 A ↔ B
          </button>

          <button
            onClick={handleSyncAtoB}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50/50 hover:bg-emerald-50 border border-emerald-150 rounded-xl transition-all cursor-pointer"
            title="将Record A的体温身高体重肌酐一键同步覆盖至Record B"
          >
            <ClipboardCopy className="w-3.5 h-3.5" />
            同步 A体征 → B
          </button>

          <button
            onClick={() => setIsReportOpen(true)}
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-md shadow-indigo-100 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            生成 PDF 对照报表
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 space-y-6">
        
        {/* Active Simulation Intro Banner */}
        {recordA.patientName === '张建国 (腺癌IV期)' && (
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 rounded-2xl p-4 flex gap-4 items-start shadow-sm leading-relaxed">
            <span className="p-2 bg-indigo-100 rounded-xl text-indigo-700 hidden sm:block shrink-0 mt-0.5">
              <Info className="w-5 h-5" />
            </span>
            <div className="text-xs text-indigo-900">
              <strong className="text-sm font-bold text-indigo-950 block mb-1">正在浏览：肾功减退治疗方案变更的真实对比算例</strong>
              该算例高度符合常见临床事件。病患在方案 A 中肾功尚好（Scr 85μmol/L，CrCl 87 ml/min），采用 <strong>AP方案（培美他塞+顺铂）</strong> 滴注。
              但在下一周期起病人体重大幅减轻，且肌酐跃升至 110μmol/L，顺铂高度致吐和对肾小管的损害在老年患者上有极高风险，因而在方案 B 中一键将其调整为 <strong>AC（培美他塞+卡铂）</strong> 方案（通过卡铂 <strong>AUC 5</strong> 指数及 Calvert 高级公式换算），规避了顺铂的水化补液副作用，保护了肾脏安全。
            </div>
          </div>
        )}

        {/* 3. Columns: Record A and B side-by-side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <DosingCard
            record={recordA}
            calcResult={calcA}
            onChange={(update) => setRecordA(prev => ({ ...prev, ...update }))}
            onCopyToOther={() => setRecordB(prev => ({
              ...prev,
              patientName: recordA.patientName,
              age: recordA.age,
              gender: recordA.gender,
              height: recordA.height,
              weight: recordA.weight,
              bsaMethod: recordA.bsaMethod,
              serumCreatinine: recordA.serumCreatinine,
              creatinineUnit: recordA.creatinineUnit,
              selectedRegimenId: recordA.selectedRegimenId,
              customDoseRates: { ...recordA.customDoseRates },
              notes: recordA.notes
            }))}
            otherRecordId="B"
          />

          <DosingCard
            record={recordB}
            calcResult={calcB}
            onChange={(update) => setRecordB(prev => ({ ...prev, ...update }))}
            onCopyToOther={() => setRecordA(prev => ({
              ...prev,
              patientName: recordB.patientName,
              age: recordB.age,
              gender: recordB.gender,
              height: recordB.height,
              weight: recordB.weight,
              bsaMethod: recordB.bsaMethod,
              serumCreatinine: recordB.serumCreatinine,
              creatinineUnit: recordB.creatinineUnit,
              selectedRegimenId: recordB.selectedRegimenId,
              customDoseRates: { ...recordB.customDoseRates },
              notes: recordB.notes
            }))}
            otherRecordId="A"
          />
        </div>

        {/* 4. Contrast Comparisons & Clinical Precautions Details */}
        <DosingComparison
          recordA={recordA}
          calcA={calcA}
          recordB={recordB}
          calcB={calcB}
        />

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-150 py-6 text-center text-xs text-slate-400 mt-12 shrink-0">
        <p>© 2026 OncoDose 临床决策系统. 数据遵循 CSCO 及 NCCN 最新肺癌化学治疗指南标准计算公式.</p>
        <p className="mt-1">本软件为临床剂量计算器的对照研究辅助，计算结果仅供合格医师药师核对，不得代替直接临床决策判断。</p>
      </footer>

      {/* Printable Report Modal Overlay */}
      <ReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        recordA={recordA}
        calcA={calcA}
        recordB={recordB}
        calcB={calcB}
      />
    </div>
  );
}
