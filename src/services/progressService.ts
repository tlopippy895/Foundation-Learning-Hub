import { fetchPupilProgress, recordLessonProgress } from './api';

export const progressService = {
  getProgress: fetchPupilProgress,
  recordProgress: recordLessonProgress,
};
