import { recordLessonProgress, getPatientRemediation } from './api';

export const assessmentService = {
  submit: recordLessonProgress,
  getRemediation: getPatientRemediation,
};
