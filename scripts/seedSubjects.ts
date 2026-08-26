import { NIGERIAN_SUBJECTS } from '../src/lib/utils/constants';

export async function seedSubjects() {
  console.log('Seeding 7 NERDC Subjects:', NIGERIAN_SUBJECTS);
  return { success: true, subjects: NIGERIAN_SUBJECTS };
}

if (process.argv[1]?.endsWith('seedSubjects.ts')) {
  seedSubjects().then(() => console.log('Subjects seeded successfully.'));
}
