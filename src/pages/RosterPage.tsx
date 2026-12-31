import { senseiProfile } from '../data/profile';
import { students } from '../data/students';
import { useStudentFilters } from '../hooks/useStudentFilters';
import { FilterBar } from '../components/roster/FilterBar';
import { RosterGrid } from '../components/roster/RosterGrid';
import { SenseiHeader } from '../components/roster/SenseiHeader';

export function RosterPage() {
  const {
    filters,
    filteredStudents,
    activeFilterCount,
    setSearch,
    setOwnership,
    toggleMultiValue,
    toggleUeOnly,
    toggleLimitedOnly,
    setSortBy,
    toggleSortDir,
    resetFilters,
  } = useStudentFilters(students);

  return (
    <div className="schale-grid-bg min-h-screen">
      <SenseiHeader
        profile={senseiProfile}
        totalCount={students.length}
        filteredCount={filteredStudents.length}
      />

      <main className="mx-auto max-w-7xl space-y-5 px-4 py-5 sm:px-6">
        <FilterBar
          filters={filters}
          activeFilterCount={activeFilterCount}
          onSearchChange={setSearch}
          onOwnershipChange={setOwnership}
          onToggleMulti={toggleMultiValue}
          onToggleUeOnly={toggleUeOnly}
          onToggleLimitedOnly={toggleLimitedOnly}
          onSortByChange={setSortBy}
          onToggleSortDir={toggleSortDir}
          onReset={resetFilters}
        />

        <RosterGrid students={filteredStudents} onResetFilters={resetFilters} />
      </main>
    </div>
  );
}
