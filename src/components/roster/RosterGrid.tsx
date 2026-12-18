import { SearchX } from 'lucide-react';
import type { Student } from '../../types/student';
import { StudentCard } from './StudentCard';

interface RosterGridProps {
  students: Student[];
  onResetFilters: () => void;
}

export function RosterGrid({ students, onResetFilters }: RosterGridProps) {
  if (students.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-card)]/85 px-6 py-16 text-center">
        <SearchX className="mb-3 h-10 w-10 text-[var(--text-secondary)]" />
        <h2 className="text-base font-bold text-[var(--text-primary)]">
          No matching students
        </h2>
        <p className="mt-1 max-w-md text-xs font-medium text-[var(--text-secondary)]">
          Try adjusting your search query or clearing one of the active multi-filters.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-4 cursor-pointer rounded-lg bg-[var(--brand-cyan)] px-4 py-2 text-xs font-bold text-white shadow-xs hover:opacity-90"
        >
          Clear All Filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {students.map((student) => (
        <StudentCard key={student.slug} student={student} />
      ))}
    </div>
  );
}
