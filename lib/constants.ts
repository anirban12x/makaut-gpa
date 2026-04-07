export const SEMESTER_CREDITS = [
  { id: 1, label: 'Sem 1', credits: 17.5, color: 'brand-purple', hex: '#7C3AED' },
  { id: 2, label: 'Sem 2', credits: 20.5, color: 'brand-indigo', hex: '#4F46E5' },
  { id: 3, label: 'Sem 3', credits: 22, color: 'brand-cyan', hex: '#06B6D4' },
  { id: 4, label: 'Sem 4', credits: 21, color: 'brand-pink', hex: '#EC4899' },
  { id: 5, label: 'Sem 5', credits: 24, color: 'brand-lime', hex: '#84CC16' },
  { id: 6, label: 'Sem 6', credits: 22, color: 'brand-amber', hex: '#F59E0B' },
  { id: 7, label: 'Sem 7', credits: 18, color: 'brand-rose', hex: '#F43F5E' },
  { id: 8, label: 'Sem 8', credits: 15, color: 'brand-emerald', hex: '#10B981' }, // teal/emerald
] as const;

export const GRADE_SCALE = [
  { letter: 'O', name: 'Outstanding', min: 90, max: 100, points: 10, color: 'brand-lime', hex: '#84CC16' },
  { letter: 'E', name: 'Excellent', min: 80, max: 89, points: 9, color: 'brand-cyan', hex: '#06B6D4' },
  { letter: 'A', name: 'Very Good', min: 70, max: 79, points: 8, color: 'brand-indigo', hex: '#4F46E5' },
  { letter: 'B', name: 'Good', min: 60, max: 69, points: 7, color: 'brand-purple', hex: '#7C3AED' },
  { letter: 'C', name: 'Fair', min: 50, max: 59, points: 6, color: 'brand-amber', hex: '#F59E0B' },
  { letter: 'D', name: 'Below Average', min: 40, max: 49, points: 5, color: 'orange-500', hex: '#F97316' },
  { letter: 'F', name: 'Failed', min: 0, max: 39, points: 2, color: 'brand-rose', hex: '#F43F5E' },
  { letter: 'I', name: 'Incomplete', min: -1, max: -1, points: 2, color: 'ink-muted', hex: '#8888AA' },
] as const;

export const CGPA_TIERS = [
  { min: 9.0, max: 10.0, letter: 'O', name: 'Outstanding', color: 'text-brand-lime', hex: '#84CC16', tier: 'Distinction' },
  { min: 8.0, max: 8.99, letter: 'E', name: 'Excellent', color: 'text-brand-cyan', hex: '#06B6D4', tier: 'First Class' },
  { min: 7.0, max: 7.99, letter: 'A', name: 'Very Good', color: 'text-brand-indigo', hex: '#4F46E5', tier: 'First Class' },
  { min: 6.0, max: 6.99, letter: 'B', name: 'Good', color: 'text-brand-purple', hex: '#7C3AED', tier: 'First Class' },
  { min: 5.0, max: 5.99, letter: 'C', name: 'Fair', color: 'text-brand-amber', hex: '#F59E0B', tier: 'Second Class' },
  { min: 4.0, max: 4.99, letter: 'D', name: 'Below Average', color: 'text-orange-500', hex: '#F97316', tier: 'Pass' },
  { min: 0.0, max: 3.99, letter: 'F', name: 'Failed', color: 'text-brand-rose', hex: '#F43F5E', tier: 'Fail' },
] as const;
