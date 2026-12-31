import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type {
  AttackType,
  CombatRole,
  DefenseType,
  PositionType,
  SchoolName,
  SquadType,
  Student,
} from '../types/student';

export type SortField = 'default' | 'name' | 'level' | 'stars' | 'bond' | 'school';
export type SortDirection = 'asc' | 'desc';
export type OwnershipFilter = 'all' | 'owned' | 'unowned';

export interface RosterFilters {
  search: string;
  ownership: OwnershipFilter;
  squads: SquadType[];
  attacks: AttackType[];
  defenses: DefenseType[];
  roles: CombatRole[];
  positions: PositionType[];
  schools: SchoolName[];
  rarities: Array<1 | 2 | 3>;
  ueOnly: boolean;
  limitedOnly: boolean;
  sortBy: SortField;
  sortDir: SortDirection;
}

function parseList<T extends string>(value: string | null): T[] {
  if (!value) return [];
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean) as T[];
}

function parseNumberList<T extends number>(value: string | null): T[] {
  if (!value) return [];
  return value
    .split(',')
    .map((item) => Number(item.trim()))
    .filter((n) => !Number.isNaN(n)) as T[];
}

export function useStudentFilters(allStudents: Student[]) {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: RosterFilters = useMemo(
    () => ({
      search: searchParams.get('q') ?? '',
      ownership: (searchParams.get('own') as OwnershipFilter) || 'all',
      squads: parseList<SquadType>(searchParams.get('squad')),
      attacks: parseList<AttackType>(searchParams.get('atk')),
      defenses: parseList<DefenseType>(searchParams.get('def')),
      roles: parseList<CombatRole>(searchParams.get('role')),
      positions: parseList<PositionType>(searchParams.get('pos')),
      schools: parseList<SchoolName>(searchParams.get('school')),
      rarities: parseNumberList<1 | 2 | 3>(searchParams.get('rarity')),
      ueOnly: searchParams.get('ue') === '1',
      limitedOnly: searchParams.get('limited') === '1',
      sortBy: (searchParams.get('sort') as SortField) || 'default',
      sortDir: (searchParams.get('dir') as SortDirection) || 'desc',
    }),
    [searchParams],
  );

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (!value) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const toggleMultiValue = (key: string, current: string[], item: string) => {
    const exists = current.includes(item);
    const updated = exists ? current.filter((v) => v !== item) : [...current, item];
    updateParam(key, updated.length > 0 ? updated.join(',') : null);
  };

  const setSearch = (value: string) => updateParam('q', value.trim() ? value : null);
  const setOwnership = (value: OwnershipFilter) =>
    updateParam('own', value === 'all' ? null : value);
  const toggleUeOnly = () => updateParam('ue', filters.ueOnly ? null : '1');
  const toggleLimitedOnly = () =>
    updateParam('limited', filters.limitedOnly ? null : '1');
  const setSortBy = (value: SortField) =>
    updateParam('sort', value === 'default' ? null : value);
  const toggleSortDir = () =>
    updateParam('dir', filters.sortDir === 'desc' ? 'asc' : 'desc');

  const resetFilters = () => setSearchParams({}, { replace: true });

  const activeFilterCount =
    (filters.search ? 1 : 0) +
    (filters.ownership !== 'all' ? 1 : 0) +
    filters.squads.length +
    filters.attacks.length +
    filters.defenses.length +
    filters.roles.length +
    filters.positions.length +
    filters.schools.length +
    filters.rarities.length +
    (filters.ueOnly ? 1 : 0) +
    (filters.limitedOnly ? 1 : 0);

  const filteredStudents = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    const list = allStudents.filter((student) => {
      if (query) {
        const haystack = [
          student.name,
          student.variant ?? '',
          student.school,
          student.club,
          student.profile.fullName,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      if (filters.squads.length > 0 && !filters.squads.includes(student.squad)) {
        return false;
      }
      if (filters.attacks.length > 0 && !filters.attacks.includes(student.attackType)) {
        return false;
      }
      if (filters.defenses.length > 0 && !filters.defenses.includes(student.defenseType)) {
        return false;
      }
      if (filters.roles.length > 0 && !filters.roles.includes(student.role)) {
        return false;
      }
      if (filters.positions.length > 0 && !filters.positions.includes(student.position)) {
        return false;
      }
      if (filters.schools.length > 0 && !filters.schools.includes(student.school)) {
        return false;
      }
      if (filters.rarities.length > 0 && !filters.rarities.includes(student.baseRarity)) {
        return false;
      }
      if (filters.ueOnly && !student.uniqueWeapon.unlocked) {
        return false;
      }
      if (filters.limitedOnly && !student.isLimited) {
        return false;
      }
      const isOwned = student.owned !== false;
      if (filters.ownership === 'owned' && !isOwned) {
        return false;
      }
      if (filters.ownership === 'unowned' && isOwned) {
        return false;
      }

      return true;
    });

    if (filters.sortBy === 'default') {
      return list;
    }

    const dir = filters.sortDir === 'asc' ? 1 : -1;
    return [...list].sort((a, b) => {
      switch (filters.sortBy) {
        case 'name':
          return a.name.localeCompare(b.name) * dir;
        case 'school':
          return a.school.localeCompare(b.school) * dir;
        case 'level':
          return (a.level - b.level) * dir;
        case 'bond':
          return (a.bondRank - b.bondRank) * dir;
        case 'stars': {
          const scoreA = a.currentStars * 10 + (a.uniqueWeapon.unlocked ? a.uniqueWeapon.stars : 0);
          const scoreB = b.currentStars * 10 + (b.uniqueWeapon.unlocked ? b.uniqueWeapon.stars : 0);
          return (scoreA - scoreB) * dir;
        }
        default:
          return 0;
      }
    });
  }, [allStudents, filters]);

  return {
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
  };
}
