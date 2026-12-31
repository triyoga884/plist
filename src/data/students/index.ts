import type { Student } from '../../types/student';
import { airiBand } from './airi-band';
import { driveStudents } from './drive-roster';
import { driveStudentsBatch2 } from './drive-roster-batch2';
import { driveStudentsBatch3 } from './drive-roster-batch3';
import { driveStudentsBatch4A } from './drive-roster-batch4a';
import { driveStudentsBatch4B } from './drive-roster-batch4b';
import { driveStudentsBatch5A } from './drive-roster-batch5a';
import { driveStudentsBatch5B } from './drive-roster-batch5b';
import { airiStudent, unownedStudents } from './unowned-roster';

/**
 * Master static roster list (Zero API / Zero Database).
 * To add a new student:
 * 1. Add a student entry in src/data/students/
 * 2. Include it in the `students` array below
 */
export const students: Student[] = [
  airiStudent,
  airiBand,
  ...driveStudents,
  ...driveStudentsBatch2,
  ...driveStudentsBatch3,
  ...driveStudentsBatch4A,
  ...driveStudentsBatch4B,
  ...driveStudentsBatch5A,
  ...driveStudentsBatch5B,
  ...unownedStudents,
];

export function getStudentBySlug(slug: string): Student | undefined {
  return students.find((student) => student.slug === slug);
}
