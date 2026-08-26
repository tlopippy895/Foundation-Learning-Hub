export async function handleCalculateProgressFunction(pupilId: string) {
  return {
    pupilId,
    totalMastered: 0,
    averageScore: 0,
  };
}
