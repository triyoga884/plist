import type { Student } from '../../types/student';
import { airiBand } from './airi-band';
import { driveStudents } from './drive-roster';
import { driveStudentsBatch2 } from './drive-roster-batch2';
import { driveStudentsBatch3 } from './drive-roster-batch3';

/**
 * Master static roster list (Zero API / Zero Database).
 * To add a new student:
 * 1. Add a student entry in src/data/students/
 * 2. Include it in the `students` array below
 */
export const students: Student[] = [
  airiBand,
  ...driveStudents,
  ...driveStudentsBatch2,
  ...driveStudentsBatch3,
];

export function getStudentBySlug(slug: string): Student | undefined {
  return students.find((student) => student.slug === slug);
}
