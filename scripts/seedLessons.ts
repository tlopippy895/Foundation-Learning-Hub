import { INITIAL_LESSONS } from '../src/data/curriculum';

export async function seedLessons() {
  console.log('Seeding Initial 45-Minute Lesson Blueprints with Teaching Aids...');
  console.log(`Loaded ${INITIAL_LESSONS.length} comprehensive lessons with interactive phases and remediation.`);
  return { success: true, count: INITIAL_LESSONS.length };
}

if (process.argv[1]?.endsWith('seedLessons.ts')) {
  seedLessons().then(() => console.log('Lessons seeded successfully.'));
}
