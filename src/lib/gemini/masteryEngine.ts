import { generateParentReport } from '../../services/api';

export async function buildParentDiagnosticReport(params: {
  pupilName: string;
  classLevel: string;
  strongTopics: string[];
  weakTopics: string[];
  averageScore: number;
}): Promise<string> {
  return generateParentReport(params);
}
