import { generateAILesson } from '../../services/api';
import { Lesson, SubjectName, ClassLevel, TeacherId } from '../../types';

export async function generateDynamicLesson(params: {
  topic: string;
  subject: SubjectName;
  classLevel: ClassLevel;
  teacherId: TeacherId;
}): Promise<Lesson> {
  return generateAILesson(params);
}
