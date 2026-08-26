import { fetchLessons, fetchLessonById, generateAILesson } from './api';

export const lessonService = {
  getAll: fetchLessons,
  getById: fetchLessonById,
  generateWithAI: generateAILesson,
};
