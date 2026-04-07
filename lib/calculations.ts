import { SemesterData, YearData, CGPAResult } from './types';
import { SEMESTER_CREDITS, CGPA_TIERS } from './constants';

export const calculateCreditIndex = (gpa: number | null, credits: number): number => {
  if (gpa === null || gpa === 0) return 0;
  return Math.round(gpa * credits);
};

export const calculateYGPA = (sem1: SemesterData, sem2: SemesterData): number | null => {
  if (sem1.gpa === null || sem2.gpa === null) return null;
  
  const ci1 = calculateCreditIndex(sem1.gpa, sem1.credits);
  const ci2 = calculateCreditIndex(sem2.gpa, sem2.credits);
  const totalCredits = sem1.credits + sem2.credits;
  
  if (totalCredits === 0) return 0;
  return Number(((ci1 + ci2) / totalCredits).toFixed(2));
};

export const calculateCGPA = (activeSemesters: SemesterData[]): CGPAResult => {
  if (activeSemesters.length === 0) {
    return { cgpa: null, tier: null, percentage: null };
  }

  let totalCreditIndex = 0;
  let totalCredits = 0;
  let hasAnyInput = false;

  for (const sem of activeSemesters) {
    if (sem.gpa !== null && sem.gpa > 0) {
      hasAnyInput = true;
    }
    const ci = calculateCreditIndex(sem.gpa, sem.credits);
    totalCreditIndex += ci;
    totalCredits += sem.credits;
  }

  if (!hasAnyInput || totalCredits === 0) {
    return { cgpa: null, tier: null, percentage: null };
  }

  const rawCgpa = totalCreditIndex / totalCredits;
  // Format exactly to 2 decimal places but store as number
  const cgpa = Number(rawCgpa.toFixed(2));
  
  // MAKAUT formula: (CGPA - 0.75) * 10
  let percentage = Math.max(0, Number(((cgpa - 0.75) * 10).toFixed(2)));
  if (percentage > 100) percentage = 100;
  
  const tier = CGPA_TIERS.find(t => cgpa >= t.min && cgpa <= t.max) || null;

  return { cgpa, percentage, tier };
};

export const getColorForCGPA = (cgpa: number | null): string => {
  if (cgpa === null) return '#1E1E35'; // surface-3
  if (cgpa >= 9.0) return '#84CC16'; // lime
  if (cgpa >= 7.5) return '#06B6D4'; // cyan
  if (cgpa >= 6.0) return '#F59E0B'; // amber
  return '#F43F5E'; // rose
};
