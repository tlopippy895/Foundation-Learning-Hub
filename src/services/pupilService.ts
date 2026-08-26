import { Pupil } from '../types';
import { fetchPupils, createPupil, updatePupilTeacher } from './api';

export const pupilService = {
  getAll: fetchPupils,
  create: createPupil,
  updateTeacher: updatePupilTeacher,
};
