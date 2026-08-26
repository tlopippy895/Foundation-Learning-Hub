import { TeacherId, TeacherProfile } from '../../types';
import { TEACHERS } from '../../data/teachers';

export function getTeacherPersona(teacherId: TeacherId): TeacherProfile {
  return TEACHERS[teacherId] || TEACHERS.teacher_funmi;
}

export function formatEncouragement(teacherId: TeacherId, childName: string): string {
  const teacher = getTeacherPersona(teacherId);
  const randomIndex = Math.floor(Math.random() * teacher.encouragements.length);
  return `${teacher.encouragements[randomIndex]} Well done, ${childName}!`;
}

export function formatRemediation(teacherId: TeacherId, hint: string): string {
  const teacher = getTeacherPersona(teacherId);
  const randomIndex = Math.floor(Math.random() * teacher.remedialPrompts.length);
  return `${teacher.remedialPrompts[randomIndex]} ${hint}`;
}
