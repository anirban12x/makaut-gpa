export type SemesterData = {
  id: number;
  label: string;
  credits: number;
  color: string;
  hex: string;
  gpa: number | null; // null means empty input
};

export type YearData = {
  year: number;
  sem1: SemesterData;
  sem2: SemesterData;
  isComplete: boolean;
  isActive: boolean; // if at least one semester is active
  ygpa: number | null;
};

export type CGPAResult = {
  cgpa: number | null;
  percentage: number | null;
  tier: typeof import('./constants').CGPA_TIERS[number] | null;
};
