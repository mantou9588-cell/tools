/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Gender = 'male' | 'female';
export type BSAMethod = 'mosteller' | 'dubois';
export type CreatinineUnit = 'umol/L' | 'mg/dL';

export interface PatientParams {
  name: string;
  age: number;
  gender: Gender;
  height: number; // in cm
  weight: number; // in kg
  serumCreatinine: number; // in umol/L or mg/dL
  creatinineUnit: CreatinineUnit;
}

export interface Drug {
  id: string;
  name: string;
  englishName: string;
  standardDoseRate: number; // e.g. 500
  doseUnit: 'mg/m²' | 'AUC'; // mg/m² or AUC (for Carboplatin)
  category: 'platinum' | 'taxane' | 'antimetabolite' | 'podophyllotoxin' | 'vinca_alkaloids';
  categoryLabel: string;
  administration: string; // e.g. "静脉滴注 10分钟以上"
  dilution: string; // e.g. "0.9% 生理盐水 100ml"
  interval: string; // e.g. "Q21/Q28 (每3-4周重复一次)"
  premedication: string[];
  contraindications: string[];
  monitoring: string[]; // e.g. "血常规、肝肾功能、听力、神经毒性"
  safeRange: { min: number; max: number }; // standard therapeutic dose range
}

export interface Regimen {
  id: string;
  name: string;
  englishName: string;
  description: string;
  drugIds: string[];
  type: 'NSCLC' | 'SCLC' | 'Both';
  recommendedCycle: string;
}

export interface DosingRecord {
  id: 'A' | 'B';
  patientName: string;
  age: number;
  gender: Gender;
  height: number;
  weight: number;
  bsaMethod: BSAMethod;
  serumCreatinine: number;
  creatinineUnit: CreatinineUnit;
  selectedRegimenId: string;
  customDoseRates: Record<string, number>; // Maps drugId -> dose rate (mg/m² or AUC)
  notes: string;
}

export interface CalculationResult {
  bsa: number; // m²
  gfr: number; // ml/min (Creatinine Clearance via Cockcroft-Gault)
  drugDoses: Array<{
    drugId: string;
    drugName: string;
    originalUnit: string;
    doseRate: number; // chosen rate (e.g. 500 mg/m² or AUC 5)
    totalDose: number; // calculated total mg
    isCalvert: boolean;
    dilution: string;
    administration: string;
  }>;
}
