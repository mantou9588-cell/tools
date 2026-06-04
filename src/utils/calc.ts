import { BSAMethod, Gender, CreatinineUnit, DosingRecord, CalculationResult } from '../types';
import { CHEMO_DRUGS } from '../data/chemoData';

/**
 * Calculates Body Surface Area (BSA) in square meters (m²)
 */
export function calculateBSA(heightCm: number, weightKg: number, method: BSAMethod): number {
  if (heightCm <= 0 || weightKg <= 0) return 0;
  
  if (method === 'mosteller') {
    // Mosteller: BSA = sqrt( (Height(cm) * Weight(kg)) / 3600 )
    return Math.sqrt((heightCm * weightKg) / 3600);
  } else {
    // Du Bois & Du Bois: BSA = 0.007184 * Height(cm)^0.725 * Weight(kg)^0.425
    return 0.007184 * Math.pow(heightCm, 0.725) * Math.pow(weightKg, 0.425);
  }
}

/**
 * Calculates Glomerular Filtration Rate (estimated Creatinine Clearance CrCl) using Cockcroft-Gault formula
 * Result is in ml/min.
 */
export function calculateCrCl(
  age: number,
  weightKg: number,
  gender: Gender,
  serumCreatinine: number,
  unit: CreatinineUnit
): number {
  if (age <= 0 || weightKg <= 0 || serumCreatinine <= 0) return 0;

  // Convert creatinine to mg/dL if it is in umol/L (1 mg/dL = 88.4 umol/L)
  const scrMgDl = unit === 'mg/dL' ? serumCreatinine : serumCreatinine / 88.4;

  // Cockcroft-Gault formula:
  // Male: CrCl = (140 - Age) * Weight(kg) / (72 * SCr(mg/dL))
  // Female: CrCl = Male * 0.85
  let crCl = ((140 - age) * weightKg) / (72 * scrMgDl);
  
  if (gender === 'female') {
    crCl *= 0.85;
  }

  return crCl;
}

/**
 * Computes chemotherapy drug dosages based on record details
 */
export function calculateDoses(record: DosingRecord): CalculationResult {
  const bsa = calculateBSA(record.height, record.weight, record.bsaMethod);
  const rawGfr = calculateCrCl(
    record.age,
    record.weight,
    record.gender,
    record.serumCreatinine,
    record.creatinineUnit
  );
  
  // Clinically capped GFR to 125 ml/min inside Calvert Formula to prevent Carboplatin overdosing
  const gfrCapped = Math.min(rawGfr, 125);

  const matchedRegimen = record.selectedRegimenId;
  const drugDoses: CalculationResult['drugDoses'] = [];

  // Iterate over drugs configured in this record
  CHEMO_DRUGS.forEach((drug) => {
    const isCustomized = record.customDoseRates[drug.id] !== undefined;
    const doseRate = isCustomized ? record.customDoseRates[drug.id] : drug.standardDoseRate;
    
    // Check if drug is in selected regimen
    // We can also calculate all of them, but we only list drugs relevant to selected regimen in this record
    const isCarboplatin = drug.id === 'carboplatin';

    let totalDose = 0;
    if (isCarboplatin) {
      // Calvert: Dose(mg) = AUC * (GFR + 25)
      // We use capped GFR clinically
      totalDose = doseRate * (gfrCapped + 25);
    } else {
      // BSA-based: Dose(mg) = Rate(mg/m²) * BSA(m²)
      totalDose = doseRate * bsa;
    }

    drugDoses.push({
      drugId: drug.id,
      drugName: drug.name,
      originalUnit: drug.doseUnit,
      doseRate,
      totalDose: parseFloat(totalDose.toFixed(1)),
      isCalvert: isCarboplatin,
      dilution: drug.dilution,
      administration: drug.administration
    });
  });

  return {
    bsa: parseFloat(bsa.toFixed(3)),
    gfr: parseFloat(rawGfr.toFixed(1)),
    drugDoses
  };
}
