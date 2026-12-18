import {
  Award,
  Crosshair,
  Flame,
  Lock,
  Search,
  Shield,
  Sparkles,
  Star,
  Swords,
  Wrench,
} from 'lucide-react';
import type { AttackType, Student } from '../../types/student';
import type { DetailTabKey } from './DetailTabs';

interface BasicInfoTabProps {
  student: Student;
  onOpenDetailedStats: () => void;
  onSelectTab: (tab: DetailTabKey) => void;
}

const HEX_COLOR: Record<AttackType, string> = {
  Explosive: 'bg-[var(--type-explosive)]',
  Piercing: 'bg-[var(--type-piercing)]',
  Mystic: 'bg-[var(--type-mystic)]',
  Sonic: 'bg-[var(--type-sonic)]',
};

export function BasicInfoTab({
  student,
  onOpenDetailedStats,
  onSelectTab,
}: BasicInfoTabProps) {
  const { stats, skills, equipment, uniqueWeapon, bondGear } = student;

  const skillItems = [
    { key: 'EX Skill', skill: skills.ex, isEx: true, Icon: Sparkles },
    { key: 'Basic Skill', skill: skills.basic, isEx: false, Icon: Crosshair },
    { key: 'Enhanced Skill', skill: skills.enhanced, isEx: false, Icon: Swords },
    { key: 'Sub Skill', skill: skills.sub, isEx: false, Icon: Flame },
  ];

  return (
    <div className="space-y-3.5">
      {/* SECTION 1: STATS */}
      <section className="rounded-xl border border-[var(--border-default)] bg-[var(--surface-card)] p-2.5 shadow-2xs">
        {/* Navy Stats Header Bar */}
        <div className="flex items-center justify-between -skew-x-6 rounded-sm bg-[var(--surface-navy)] px-3 py-1.5 text-white">
          <span className="skew-x-6 text-sm font-extrabold tracking-wide">Stats</span>
          <button
            type="button"
            onClick={onOpenDetailedStats}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xs bg-[var(--surface-card)] px-3 py-0.5 text-xs font-extrabold text-[var(--text-primary)] shadow-2xs transition-colors hover:bg-[var(--surface-subtle)]"
          >
            <Search className="h-3.5 w-3.5 skew-x-6 text-[var(--brand-cyan)]" aria-hidden="true" />
            <span className="skew-x-6">Details</span>
          </button>
        </div>

        {/* 2x2 Summary Stats + Right Badge */}
        <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-12">
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 px-2 py-1 sm:col-span-9">
            <div className="flex items-baseline justify-between border-b border-[var(--border-default)] pb-1.5">
              <span className="text-xs font-bold text-[var(--text-secondary)]">Max HP</span>
              <span className="font-mono text-base font-extrabold text-[var(--text-primary)]">
                {stats.hp.toLocaleString()}
              </span>
            </div>
            <div className="flex items-baseline justify-between border-b border-[var(--border-default)] pb-1.5">
              <span className="text-xs font-bold text-[var(--text-secondary)]">ATK</span>
              <span className="font-mono text-base font-extrabold text-[var(--text-primary)]">
                {stats.atk.toLocaleString()}
              </span>
            </div>
            <div className="flex items-baseline justify-between pt-0.5">
              <span className="text-xs font-bold text-[var(--text-secondary)]">DEF</span>
              <span className="font-mono text-base font-extrabold text-[var(--text-primary)]">
                {stats.def.toLocaleString()}
              </span>
            </div>
            <div className="flex items-baseline justify-between pt-0.5">
              <span className="text-xs font-bold text-[var(--text-secondary)]">Healing</span>
              <span className="font-mono text-base font-extrabold text-[var(--text-primary)]">
                {stats.healing.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="flex items-stretch sm:col-span-3">
            <button
              type="button"
              onClick={onOpenDetailedStats}
              className="flex w-full -skew-x-6 cursor-pointer flex-col items-center justify-center rounded-md bg-[var(--ba-teal-800)] px-3 py-2 text-center text-white shadow-xs transition-opacity hover:opacity-92"
            >
              <span className="skew-x-6 text-[11px] font-extrabold leading-tight">
                Full Stats
              </span>
              <span className="skew-x-6 mt-0.5 text-[10px] font-semibold text-[#A5E0F5]">
                13 Attributes
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 2: 4-SKILL ROW */}
      <section className="grid grid-cols-2 gap-2 sm:grid-cols-12">
        <div className="col-span-2 grid grid-cols-2 gap-2 sm:col-span-9 sm:grid-cols-4">
          {skillItems.map(({ key, skill, isEx, Icon }) => {
            const isMax = skill.level >= skill.maxLevel;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectTab('skills')}
                title={`${key}: ${skill.name}`}
                className="group flex -skew-x-6 cursor-pointer flex-col items-center justify-between rounded-lg border border-[var(--border-default)] bg-[var(--surface-card)] px-2 py-2.5 shadow-2xs transition-colors hover:border-[var(--brand-cyan)] hover:bg-[var(--surface-canvas)]"
              >
                <span className="skew-x-6 text-[10px] font-extrabold italic text-[var(--text-secondary)]">
                  {key}
                </span>

                <div className="my-2 skew-x-6">
                  <div
                    className={`relative flex h-12 w-12 items-center justify-center ${
                      isEx ? 'rounded-full ring-2 ring-[var(--border-strong)] ring-offset-2' : ''
                    }`}
                  >
                    <div
                      className={`ba-hex flex h-11 w-11 items-center justify-center text-white shadow-xs transition-transform group-hover:scale-105 ${HEX_COLOR[student.attackType]}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                <span
                  className={`skew-x-6 font-mono text-xs font-black ${
                    isMax ? 'ba-max-text italic tracking-wide' : 'text-[var(--text-primary)]'
                  }`}
                >
                  {isMax ? 'MAX' : `Lv.${skill.level}`}
                </span>
              </button>
            );
          })}
        </div>

        <div className="col-span-2 flex items-stretch sm:col-span-3">
          <button
            type="button"
            onClick={() => onSelectTab('skills')}
            className="ba-action-sky flex w-full -skew-x-6 cursor-pointer flex-col items-center justify-center rounded-lg px-3 py-3 text-center text-[var(--ba-navy-900)] shadow-xs transition-all"
          >
            <span className="skew-x-6 text-sm font-black leading-tight">
              Skill Info
            </span>
            <span className="skew-x-6 mt-0.5 text-[10px] font-bold text-[var(--ba-navy-800)]/80">
              View Effects
            </span>
          </button>
        </div>
      </section>

      {/* SECTION 3: WEAPON / UNIQUE WEAPON ROW */}
      <section className="grid grid-cols-12 gap-2">
        {/* Left Weapon Type Box */}
        <div className="col-span-3 flex -skew-x-6 flex-col items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--surface-subtle)] px-2 py-2.5 sm:col-span-2">
          <Crosshair
            className="h-5 w-5 skew-x-6 text-[var(--text-secondary)]"
            aria-hidden="true"
          />
          <span className="mt-1 skew-x-6 font-mono text-sm font-black italic text-[var(--text-primary)]">
            {student.weaponType}
          </span>
        </div>

        {/* Middle Dark Weapon Showcase */}
        <button
          type="button"
          onClick={() => onSelectTab('equipment')}
          className="relative col-span-9 flex -skew-x-6 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-[#424952] px-4 py-3 text-white shadow-inner transition-opacity hover:opacity-95 sm:col-span-7"
        >
          {/* Decorative Weapon Silhouette */}
          <svg
            viewBox="0 0 220 60"
            className="pointer-events-none absolute inset-0 m-auto h-12 w-48 opacity-20"
            aria-hidden="true"
          >
            <rect x="28" y="20" width="138" height="16" rx="3" fill="#FFFFFF" />
            <rect x="166" y="24" width="32" height="7" rx="2" fill="#FFFFFF" />
            <rect x="76" y="34" width="16" height="20" rx="2" fill="#FFFFFF" />
            <rect x="122" y="34" width="14" height="16" rx="2" fill="#FFFFFF" />
          </svg>

          {uniqueWeapon.unlocked ? (
            <div className="relative z-10 flex w-full skew-x-6 items-center justify-between gap-2">
              <div className="text-left">
                <div className="text-xs font-extrabold text-[#7DD3FC]">
                  Unique Weapon
                </div>
                <div className="text-sm font-black text-white">
                  {uniqueWeapon.name}
                </div>
              </div>
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: uniqueWeapon.stars }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-[var(--ba-cyan-400)] text-[var(--ba-cyan-400)]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="mt-0.5 font-mono text-xs font-extrabold text-white">
                  Lv.{uniqueWeapon.level}/{uniqueWeapon.maxLevel}
                </span>
              </div>
            </div>
          ) : (
            <div className="relative z-10 flex skew-x-6 flex-col items-center">
              <Lock className="h-5 w-5 text-white" aria-hidden="true" />
              <div className="mt-0.5 inline-flex items-center gap-1 font-mono text-xs font-black text-[var(--ba-gold-400)]">
                <Star
                  className="h-3.5 w-3.5 fill-[var(--ba-gold-400)] text-[var(--ba-gold-400)]"
                  aria-hidden="true"
                />
                <span>5</span>
              </div>
            </div>
          )}
        </button>

        {/* Right Weapon Info Button */}
        <div className="col-span-12 flex items-stretch sm:col-span-3">
          <button
            type="button"
            onClick={() => onSelectTab('equipment')}
            className="flex w-full -skew-x-6 cursor-pointer flex-col items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--surface-subtle)] px-3 py-2 text-center text-[var(--text-secondary)] transition-colors hover:border-[var(--brand-cyan)] hover:text-[var(--text-primary)]"
          >
            <span className="skew-x-6 text-xs font-extrabold leading-tight">
              Weapon Info
            </span>
          </button>
        </div>
      </section>

      {/* SECTION 4: EQUIPMENT (3 GEAR SLOTS + BOND GEAR SLOT) */}
      <section className="grid grid-cols-12 gap-2">
        <div className="col-span-12 grid grid-cols-4 gap-2 sm:col-span-9">
          {equipment.map((item) => {
            const isEquipped = item.tier > 0;
            return (
              <button
                key={item.slot}
                type="button"
                onClick={() => onSelectTab('equipment')}
                title={
                  isEquipped
                    ? `${item.category} T${item.tier} (Lv.${item.level})`
                    : `${item.category} (Unequipped)`
                }
                className={`group relative flex -skew-x-6 cursor-pointer flex-col items-center justify-between rounded-lg border px-1.5 py-2 shadow-2xs transition-colors ${
                  isEquipped
                    ? 'border-[var(--border-default)] bg-[var(--surface-card)] hover:border-[var(--brand-cyan)] hover:bg-[var(--surface-canvas)]'
                    : 'border-[#CBD5E1] bg-[#BAC4D0]/70 hover:bg-[#BAC4D0]/90'
                }`}
              >
                {isEquipped ? (
                  <>
                    <div className="flex w-full skew-x-6 items-center justify-between">
                      <span className="font-mono text-[10px] font-bold italic text-[var(--text-secondary)]">
                        Lv.{item.level}
                      </span>
                      <span className="rounded-xs bg-[var(--surface-navy)] px-1 text-[9px] font-black text-white">
                        E
                      </span>
                    </div>

                    <div className="my-2 flex h-9 w-9 skew-x-6 items-center justify-center rounded-full bg-[var(--surface-subtle)] text-[var(--surface-navy)] transition-transform group-hover:scale-105">
                      {item.slot === 1 ? (
                        <Shield className="h-4.5 w-4.5" aria-hidden="true" />
                      ) : item.slot === 2 ? (
                        <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
                      ) : (
                        <Wrench className="h-4.5 w-4.5" aria-hidden="true" />
                      )}
                    </div>

                    <div className="flex w-full skew-x-6 items-center justify-between gap-1">
                      <span className="rounded-xs border border-[var(--brand-cyan)] bg-[#E6F4FF] px-1.5 py-0.2 font-mono text-[10px] font-black text-[var(--brand-cyan)]">
                        T{item.tier}
                      </span>
                      <span className="truncate text-[10px] font-bold text-[var(--text-secondary)]">
                        {item.category}
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center py-4 skew-x-6">
                    <span className="text-[11px] font-black italic tracking-wider text-white/85">
                      EMPTY
                    </span>
                    <span className="mt-0.5 text-[9px] font-bold text-white/75">
                      {item.category}
                    </span>
                  </div>
                )}
              </button>
            );
          })}

          {/* 4th Slot: Bond Gear / Favorite Item */}
          <button
            type="button"
            onClick={() => onSelectTab('equipment')}
            className={`flex -skew-x-6 cursor-pointer flex-col items-center justify-center rounded-lg border px-1.5 py-2 transition-colors ${
              bondGear?.unlocked
                ? 'border-[#FBCFE8] bg-[#FFF5FA] hover:border-[#EC4899]'
                : 'border-[#CBD5E1] bg-[#BAC4D0]/70 hover:bg-[#BAC4D0]/90'
            }`}
          >
            {bondGear?.unlocked ? (
              <div className="flex flex-col items-center skew-x-6">
                <Award className="h-5 w-5 text-[#EC4899]" aria-hidden="true" />
                <span className="mt-1 rounded bg-[#FCE7F3] px-1.5 py-0.5 font-mono text-[10px] font-black text-[#BE185D]">
                  T{bondGear.tier}
                </span>
              </div>
            ) : (
              <span className="skew-x-6 text-xs font-black italic tracking-wider text-white/80">
                EMPTY
              </span>
            )}
          </button>
        </div>

        <div className="col-span-12 flex items-stretch sm:col-span-3">
          <button
            type="button"
            onClick={() => onSelectTab('equipment')}
            className="ba-action-sky flex w-full -skew-x-6 cursor-pointer flex-col items-center justify-center rounded-lg px-3 py-3 text-center text-[var(--ba-navy-900)] shadow-xs transition-all"
          >
            <span className="skew-x-6 text-sm font-black leading-tight">
              Gear Info
            </span>
            <span className="skew-x-6 mt-0.5 text-[10px] font-bold text-[var(--ba-navy-800)]/80">
              View Loadout
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}
