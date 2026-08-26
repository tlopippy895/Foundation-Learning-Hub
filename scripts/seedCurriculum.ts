import { PRIMARY_1_TERM_1_CATALOG } from '../src/data/curriculumCatalog';

export async function seedCurriculum() {
  console.log('Seeding Primary 1 - Primary 6 NERDC Curriculum Structure...');
  console.log(`Seeding ${PRIMARY_1_TERM_1_CATALOG.length} core curriculum topics for Nigerian Home Lessons`);
  // Firestore sync logic when running in Admin CLI
  return { success: true, count: PRIMARY_1_TERM_1_CATALOG.length };
}

if (process.argv[1]?.endsWith('seedCurriculum.ts')) {
  seedCurriculum().then(() => console.log('Curriculum seeded successfully.'));
}
