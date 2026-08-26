import { fetchCurriculumCatalog, fetchSubjects } from './api';

export const curriculumService = {
  getCatalog: fetchCurriculumCatalog,
  getSubjects: fetchSubjects,
};
