export async function handleGenerateLessonFunction(data: {
  topic: string;
  subject: string;
  classLevel: string;
}) {
  return {
    status: 'success',
    topic: data.topic,
    standardDurationMinutes: 45,
  };
}
