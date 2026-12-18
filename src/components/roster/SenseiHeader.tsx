import { Shield, Users } from 'lucide-react';
import type { SenseiProfile } from '../../types/student';
import { ThemeToggle } from '../common/ThemeToggle';

interface SenseiHeaderProps {
  profile: SenseiProfile;
  totalCount: number;
  filteredCount: number;
}

export function SenseiHeader({
  profile,
  totalCount,
  filteredCount,
}: SenseiHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-[var(--border-default)] bg-[var(--surface-card)]/95 shadow-2xs backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 -skew-x-6 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--brand-cyan)] to-[var(--brand-sky)] text-white shadow-sm">
            <Shield className="h-5 w-5 skew-x-6" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-lg font-extrabold tracking-tight text-[var(--text-primary)] sm:text-xl">
                {profile.senseiName}&apos;s Student Roster
              </h1>
              <span className="-skew-x-12 rounded-xs bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] font-extrabold text-[var(--brand-cyan)]">
                <span className="inline-block skew-x-12">{profile.server}</span>
              </span>
              <span className="-skew-x-12 rounded-xs bg-[var(--surface-navy)] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                <span className="inline-block skew-x-12">Lv.{profile.level}</span>
              </span>
            </div>
            <p className="text-xs font-medium text-[var(--text-secondary)]">
              {profile.tagline}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-2 rounded-lg border border-[var(--border-default)] bg-[var(--surface-canvas)] px-3.5 py-2 text-xs font-bold text-[var(--text-primary)]">
            <Users className="h-4 w-4 text-[var(--brand-cyan)]" aria-hidden="true" />
            <span>
              Showing <strong className="text-[var(--brand-cyan)]">{filteredCount}</strong>{' '}
              / {totalCount} Students
            </span>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
