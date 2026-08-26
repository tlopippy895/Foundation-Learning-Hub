export async function handleAssessmentSubmitFunction(data: {
  pupilId: string;
  lessonId: string;
  score: number;
}) {
  return {
    masteryStatus: data.score >= 80 ? 'MASTERED' : 'DEVELOPING',
    recorded: true,
  };
}
