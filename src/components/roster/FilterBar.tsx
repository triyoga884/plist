import { ArrowDownUp, Filter, RotateCcw, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useState } from 'react';
import type {
  AttackType,
  CombatRole,
  DefenseType,
  PositionType,
  SchoolName,
  SquadType,
} from '../../types/student';
import type { OwnershipFilter, RosterFilters, SortField } from '../../hooks/useStudentFilters';

const SQUADS: SquadType[] = ['Striker', 'Special'];
const ATTACKS: AttackType[] = ['Explosive', 'Piercing', 'Mystic', 'Sonic'];
const DEFENSES: DefenseType[] = ['Light', 'Heavy', 'Special', 'Elastic', 'Composite'];
const ROLES: CombatRole[] = ['Tank', 'Dealer', 'Healer', 'Support', 'Tactical Support'];
const POSITIONS: PositionType[] = ['Front', 'Middle', 'Back'];
const RARITIES: Array<1 | 2 | 3> = [3, 2, 1];
const SCHOOLS: SchoolName[] = [
  'Abydos',
  'Gehenna',
  'Trinity',
  'Millennium',
  'Hyakkiyako',
  'Shanhaijing',
  'Red Winter',
  'Valkyrie',
  'Arius',
  'SRT',
  'Highlander',
  'Wildhunt',
  'Odyssey',
  'Tokiwadai',
  'ETC',
];

const ATTACK_ACTIVE: Record<AttackType, string> = {
  Explosive: 'bg-[#A70C19] text-white border-[#A70C19]',
  Piercing: 'bg-[#BF8800] text-white border-[#BF8800]',
  Mystic: 'bg-[#216F9C] text-white border-[#216F9C]',
  Sonic: 'bg-[#9431A5] text-white border-[#9431A5]',
};

const DEFENSE_ACTIVE: Record<DefenseType, string> = {
  Light: 'bg-[#A70C19] text-white border-[#A70C19]',
  Heavy: 'bg-[#BF8800] text-white border-[#BF8800]',
  Special: 'bg-[#216F9C] text-white border-[#216F9C]',
  Elastic: 'bg-[#9431A5] text-white border-[#9431A5]',
  Composite: 'bg-[#1B7E68] text-white border-[#1B7E68]',
};

interface FilterBarProps {
  filters: RosterFilters;
  activeFilterCount: number;
  onSearchChange: (val: string) => void;
  onOwnershipChange: (val: OwnershipFilter) => void;
  onToggleMulti: (key: string, current: string[], item: string) => void;
  onToggleUeOnly: () => void;
  onToggleLimitedOnly: () => void;
  onSortByChange: (val: SortField) => void;
  onToggleSortDir: () => void;
  onReset: () => void;
}

export function FilterBar({
  filters,
  activeFilterCount,
  onSearchChange,
  onOwnershipChange,
  onToggleMulti,
  onToggleUeOnly,
  onToggleLimitedOnly,
  onSortByChange,
  onToggleSortDir,
  onReset,
}: FilterBarProps) {
  const [expanded, setExpanded] = useState(true);

  const chipBase =
    'cursor-pointer rounded border px-2.5 py-1 text-xs font-bold transition-colors';
  const chipIdle =
    'border-[var(--border-default)] bg-[var(--surface-canvas)] text-[var(--text-secondary)] hover:border-[var(--brand-cyan)] hover:text-[var(--brand-cyan)]';
  const chipActive = 'border-[var(--brand-cyan)] bg-[var(--brand-cyan)] text-white';

  return (
    <section className="rounded-xl border border-[var(--border-default)] bg-[var(--surface-card)] p-4 shadow-xs">
      {/* Top Row: Search + Sort + Collapse + Reset */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search student, variant, school, club..."
            className="w-full rounded-lg border border-[var(--border-default)] bg-[var(--surface-canvas)] py-2 pr-3 pl-9 text-sm font-medium text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/75 focus:border-[var(--brand-cyan)] focus:bg-[var(--surface-card)] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center overflow-hidden rounded-lg border border-[var(--border-default)] bg-[var(--surface-canvas)]">
            <select
              aria-label="Sort students"
              value={filters.sortBy}
              onChange={(e) => onSortByChange(e.target.value as SortField)}
              className="cursor-pointer bg-[var(--surface-canvas)] px-3 py-2 text-xs font-bold text-[var(--text-primary)] focus:outline-none"
            >
              <option value="default">Sort: Default</option>
              <option value="name">Sort: Name</option>
              <option value="level">Sort: Level</option>
              <option value="stars">Sort: Star / UE</option>
              <option value="bond">Sort: Bond Rank</option>
              <option value="school">Sort: School</option>
            </select>
            <button
              type="button"
              onClick={onToggleSortDir}
              title={`Direction: ${filters.sortDir.toUpperCase()}`}
              className="cursor-pointer border-l border-[var(--border-default)] px-2.5 py-2 text-[var(--text-secondary)] hover:bg-[var(--surface-card)] hover:text-[var(--brand-cyan)]"
            >
              <ArrowDownUp className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-default)] bg-[var(--surface-canvas)] px-3 py-2 text-xs font-bold text-[var(--text-primary)] hover:border-[var(--brand-cyan)] hover:text-[var(--brand-cyan)]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filters
            {activeFilterCount > 0 && (
              <span className="rounded-full bg-[var(--brand-cyan)] px-1.5 py-0.2 text-[10px] text-white">
                {activeFilterCount}
              </span>
            )}
          </button>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-400/50 bg-red-500/10 px-3 py-2 text-xs font-bold text-red-500 hover:bg-red-500/20"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Multi-Filter Grid */}
      {expanded && (
        <div className="mt-4 space-y-3 border-t border-[var(--border-default)] pt-4">
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {/* Squad */}
            <div>
              <div className="mb-1.5 flex items-center gap-1 text-[11px] font-bold tracking-wider text-[var(--text-secondary)] uppercase">
                <Filter className="h-3 w-3" /> Squad
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SQUADS.map((squad) => {
                  const active = filters.squads.includes(squad);
                  const activeStyle =
                    squad === 'Striker'
                      ? 'border-[#D9433B] bg-[#D9433B] text-white'
                      : 'border-[#1F78D1] bg-[#1F78D1] text-white';
                  return (
                    <button
                      key={squad}
                      type="button"
                      onClick={() => onToggleMulti('squad', filters.squads, squad)}
                      className={`${chipBase} ${active ? activeStyle : chipIdle}`}
                    >
                      {squad}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Attack Type */}
            <div>
              <div className="mb-1.5 text-[11px] font-bold tracking-wider text-[#6A809E] uppercase">
                Attack Type
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ATTACKS.map((atk) => {
                  const active = filters.attacks.includes(atk);
                  return (
                    <button
                      key={atk}
                      type="button"
                      onClick={() => onToggleMulti('atk', filters.attacks, atk)}
                      className={`${chipBase} ${active ? ATTACK_ACTIVE[atk] : chipIdle}`}
                    >
                      {atk}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Defense Type */}
            <div>
              <div className="mb-1.5 text-[11px] font-bold tracking-wider text-[#6A809E] uppercase">
                Defense Armor
              </div>
              <div className="flex flex-wrap gap-1.5">
                {DEFENSES.map((def) => {
                  const active = filters.defenses.includes(def);
                  return (
                    <button
                      key={def}
                      type="button"
                      onClick={() => onToggleMulti('def', filters.defenses, def)}
                      className={`${chipBase} ${active ? DEFENSE_ACTIVE[def] : chipIdle}`}
                    >
                      {def}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Combat Role */}
            <div>
              <div className="mb-1.5 text-[11px] font-bold tracking-wider text-[#6A809E] uppercase">
                Combat Role
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ROLES.map((role) => {
                  const active = filters.roles.includes(role);
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => onToggleMulti('role', filters.roles, role)}
                      className={`${chipBase} ${active ? chipActive : chipIdle}`}
                    >
                      {role}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Position */}
            <div>
              <div className="mb-1.5 text-[11px] font-bold tracking-wider text-[#6A809E] uppercase">
                Position
              </div>
              <div className="flex flex-wrap gap-1.5">
                {POSITIONS.map((pos) => {
                  const active = filters.positions.includes(pos);
                  return (
                    <button
                      key={pos}
                      type="button"
                      onClick={() => onToggleMulti('pos', filters.positions, pos)}
                      className={`${chipBase} ${active ? chipActive : chipIdle}`}
                    >
                      {pos}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Base Rarity & UE */}
            <div>
              <div className="mb-1.5 text-[11px] font-bold tracking-wider text-[#6A809E] uppercase">
                Rarity &amp; UE
              </div>
              <div className="flex flex-wrap gap-1.5">
                {RARITIES.map((rarity) => {
                  const active = filters.rarities.includes(rarity);
                  return (
                    <button
                      key={rarity}
                      type="button"
                      onClick={() =>
                        onToggleMulti(
                          'rarity',
                          filters.rarities.map(String),
                          String(rarity),
                        )
                      }
                      className={`${chipBase} ${
                        active
                          ? 'border-[#D99B00] bg-[#F5B82E] text-[#1B2B44]'
                          : chipIdle
                      }`}
                    >
                      {rarity}★
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={onToggleUeOnly}
                  className={`${chipBase} ${
                    filters.ueOnly
                      ? 'border-[#0284C7] bg-[#0EA5E9] text-white'
                      : chipIdle
                  }`}
                >
                  UE Unlocked
                </button>
                <button
                  type="button"
                  onClick={onToggleLimitedOnly}
                  className={`inline-flex items-center gap-1 ${chipBase} ${
                    filters.limitedOnly
                      ? 'ba-limited-badge border-amber-400 text-white'
                      : chipIdle
                  }`}
                >
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Limited
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOwnershipChange(filters.ownership === 'owned' ? 'all' : 'owned')
                  }
                  className={`${chipBase} ${
                    filters.ownership === 'owned'
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : chipIdle
                  }`}
                >
                  Owned
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOwnershipChange(filters.ownership === 'unowned' ? 'all' : 'unowned')
                  }
                  className={`${chipBase} ${
                    filters.ownership === 'unowned'
                      ? 'border-slate-600 bg-slate-600 text-white'
                      : chipIdle
                  }`}
                >
                  Unowned
                </button>
              </div>
            </div>
          </div>

          {/* Schools */}
          <div>
            <div className="mb-1.5 text-[11px] font-bold tracking-wider text-[#6A809E] uppercase">
              School
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SCHOOLS.map((school) => {
                const active = filters.schools.includes(school);
                return (
                  <button
                    key={school}
                    type="button"
                    onClick={() => onToggleMulti('school', filters.schools, school)}
                    className={`${chipBase} ${active ? chipActive : chipIdle}`}
                  >
                    {school}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
