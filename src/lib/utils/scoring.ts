import { MasteryStatus } from '../../types';

export function calculateMasteryStatus(score: number): MasteryStatus {
  if (score >= 80) return 'MASTERED';
  if (score >= 70) return 'DEVELOPING';
  if (score >= 50) return 'NEEDS_SUPPORT';
  return 'INTERVENTION_REQUIRED';
}

export function formatPercentage(num: number): string {
  return `${Math.round(num)}%`;
}
