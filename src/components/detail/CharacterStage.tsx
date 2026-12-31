import {
  BookOpen,
  Building2,
  Crosshair,
  Heart,
  Home,
  Lock,
  Maximize2,
  Mountain,
  Pin,
  Shield,
  Sparkles,
  Star,
  Sword,
} from 'lucide-react';
import type { AttackType, DefenseType, Student } from '../../types/student';
import { TerrainMoodFace } from '../common/TerrainMoodFace';
import type { DetailTabKey } from './DetailTabs';

interface CharacterStageProps {
  student: Student;
  cleanView: boolean;
  onToggleCleanView: () => void;
  onSelectTab: (tab: DetailTabKey) => void;
}

const ATTACK_PILL_BG: Record<AttackType, string> = {
  Explosive: 'bg-[var(--type-explosive)]',
  Piercing: 'bg-[var(--type-piercing)]',
  Mystic: 'bg-[var(--type-mystic)]',
  Sonic: 'bg-[var(--type-sonic)]',
};

const DEFENSE_PILL_BG: Record<DefenseType, string> = {
  Light: 'bg-[var(--type-explosive)]',
  Heavy: 'bg-[var(--type-piercing)]',
  Special: 'bg-[var(--type-mystic)]',
  Elastic: 'bg-[var(--type-sonic)]',
  Composite: 'bg-[#1B7E68]',
};

export function CharacterStage({
  student,
  cleanView,
  onToggleCleanView,
  onSelectTab,
}: CharacterStageProps) {
  const isOwned = student.owned !== false;
  const isMaxLevel = student.level >= (student.maxLevel ?? 90);

  return (
    <div className="relative flex min-h-[460px] flex-col justify-end lg:min-h-[600px]">
      {/* Full Standing Student Art */}
      <div className="pointer-events-none flex flex-1 items-end justify-center pt-2">
        <img
          src={student.assets.portrait}
          alt={`${student.name}${student.variant ? ` (${student.variant})` : ''}`}
          className={`max-h-[470px] w-auto object-contain drop-shadow-[0_14px_24px_rgba(15,23,42,0.35)] lg:max-h-[560px] ${
            !isOwned ? 'grayscale-[45%] opacity-90' : ''
          }`}
        />
      </div>

      {/* Bottom In-Game Student Nameplate & Combat Strip */}
      <div
        className={`relative z-10 -mt-20 space-y-1.5 transition-opacity duration-200 ${
          cleanView ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        {/* Pinned, Limited & Unowned Badges */}
        {(student.pinned || student.isLimited || !isOwned) && (
          <div className="flex flex-wrap items-center gap-1.5">
            {!isOwned && (
              <div className="inline-flex -skew-x-12 items-center gap-1 rounded-xs bg-slate-800/90 px-2.5 py-0.5 text-[11px] font-black tracking-wider text-slate-200 uppercase shadow-xs">
                <span className="inline-flex skew-x-12 items-center gap-1">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  <span>Unowned</span>
                </span>
              </div>
            )}
            {student.pinned && (
              <div className="inline-flex items-center gap-1 rounded-full bg-[var(--ba-navy-900)]/55 px-2.5 py-0.5 text-[11px] font-bold text-white backdrop-blur-xs">
                <Pin className="h-3 w-3" aria-hidden="true" />
                <span>Pinned</span>
              </div>
            )}
            {student.isLimited && (
              <div className="ba-limited-badge inline-flex -skew-x-12 items-center gap-1 rounded-xs px-2.5 py-0.5 text-[11px] font-black tracking-wider text-white uppercase">
                <span className="inline-flex skew-x-12 items-center gap-1">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>Limited</span>
                </span>
              </div>
            )}
          </div>
        )}

        {/* Main Navy Skewed Nameplate */}
        <div className="max-w-md -skew-x-6 rounded-sm bg-[var(--surface-navy)]/95 px-3.5 py-2.5 text-white shadow-lg backdrop-blur-xs">
          {/* Top Row: Bond Heart + Name + Stars + Squad */}
          <div className="flex skew-x-6 flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className="relative inline-flex h-7 w-7 items-center justify-center"
                title={`Bond Rank ${student.bondRank}`}
              >
                <Heart
                  className="h-6 w-6 fill-[var(--ba-pink-400)] text-[#FBCFE8]"
                  aria-hidden="true"
                />
                <span className="absolute text-[10px] font-black text-white">
                  {student.bondRank}
                </span>
              </span>
              <h1 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                {student.name}
                {student.variant ? ` (${student.variant})` : ''}
              </h1>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Stars */}
              <div className="flex items-center gap-0.5">
                {Array.from({ length: student.currentStars }).map((_, idx) => (
                  <Star
                    key={`star-${idx}`}
                    className="h-3.5 w-3.5 fill-[var(--ba-gold-400)] text-[var(--ba-gold-600)]"
                    aria-hidden="true"
                  />
                ))}
                {student.uniqueWeapon.unlocked &&
                  Array.from({ length: student.uniqueWeapon.stars }).map((_, idx) => (
                    <Star
                      key={`ue-${idx}`}
                      className="h-3.5 w-3.5 fill-[var(--ba-cyan-400)] text-[#0284C7]"
                      aria-hidden="true"
                    />
                  ))}
              </div>

              {/* Squad Tag */}
              <span
                className={`rounded-xs bg-white px-2 py-0.5 text-[11px] font-black italic tracking-wide uppercase ${
                  student.squad === 'Striker'
                    ? 'text-[var(--ba-striker-red)]'
                    : 'text-[var(--ba-special-blue)]'
                }`}
              >
                {student.squad}
              </span>
            </div>
          </div>

          {/* Level + MAX + Yellow XP Progress Bar */}
          <div className="mt-1.5 skew-x-6">
            <div className="flex items-baseline justify-between font-mono text-xs font-extrabold">
              <span className="italic text-white">
                {isOwned ? `Lv.${student.level}` : 'UNOWNED'}
              </span>
              <span className="italic text-[#D6E6F9]">
                {!isOwned ? 'Not Recruited' : isMaxLevel ? 'MAX' : `/ ${student.maxLevel ?? 90}`}
              </span>
            </div>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-[var(--ingame-xp-bar)]"
                style={{
                  width: `${Math.min(100, (student.level / (student.maxLevel ?? 90)) * 100)}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Lower Combat Info Strip + 3 Quick Action Squares */}
        <div className="flex flex-wrap items-stretch gap-2">
          <div className="flex -skew-x-6 items-stretch gap-1.5 rounded-sm border border-[var(--border-default)] bg-[var(--surface-card)]/95 p-1.5 shadow-md backdrop-blur-xs">
            {/* Col 1: Role + Position */}
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-center gap-1 rounded-xs bg-[var(--surface-canvas)] px-2.5 py-1 text-xs font-extrabold text-[var(--text-primary)]">
                <Crosshair
                  className="h-3.5 w-3.5 skew-x-6 text-[var(--brand-cyan)]"
                  aria-hidden="true"
                />
                <span className="skew-x-6">{student.role}</span>
              </div>
              <div className="flex items-center justify-center rounded-xs bg-[var(--surface-navy)] px-2.5 py-1 text-xs font-black italic tracking-wider text-white uppercase">
                <span className="skew-x-6">{student.position}</span>
              </div>
            </div>

            {/* Col 2: Attack Type + Defense Armor */}
            <div className="flex flex-col gap-1">
              <div
                className={`flex items-center justify-center gap-1 rounded-xs px-2.5 py-1 text-xs font-extrabold text-white ${ATTACK_PILL_BG[student.attackType]}`}
              >
                <Sword className="h-3.5 w-3.5 skew-x-6" aria-hidden="true" />
                <span className="skew-x-6">{student.attackType}</span>
              </div>
              <div
                className={`flex items-center justify-center gap-1 rounded-xs px-2.5 py-1 text-xs font-extrabold text-white ${DEFENSE_PILL_BG[student.defenseType]}`}
              >
                <Shield className="h-3.5 w-3.5 skew-x-6" aria-hidden="true" />
                <span className="skew-x-6">{student.defenseType}</span>
              </div>
            </div>

            {/* Col 3: 3 Terrain Icons + Mood Faces */}
            <div className="grid grid-cols-3 gap-1 border-l border-[var(--border-default)] pl-1.5">
              {(
                [
                  { label: 'Urban', rank: student.terrain.urban, Icon: Building2 },
                  { label: 'Outdoor', rank: student.terrain.outdoor, Icon: Mountain },
                  { label: 'Indoor', rank: student.terrain.indoor, Icon: Home },
                ] as const
              ).map(({ label, rank, Icon }) => (
                <div
                  key={label}
                  title={`${label}: Rank ${rank}`}
                  className="flex skew-x-6 flex-col items-center justify-between gap-1 px-1"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-xs bg-[var(--surface-navy)]/75 text-white">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <TerrainMoodFace rank={rank} size="sm" />
                </div>
              ))}
            </div>
          </div>

          {/* 3 Quick In-Game Square Action Buttons */}
          <div className="flex items-end gap-1.5">
            <button
              type="button"
              onClick={onToggleCleanView}
              aria-label="Toggle clean portrait view"
              title="Toggle clean portrait view"
              className="flex h-11 w-11 -skew-x-6 cursor-pointer items-center justify-center rounded-md border border-[var(--border-default)] bg-[var(--surface-card)]/95 text-[var(--text-primary)] shadow-md transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--brand-cyan)]"
            >
              <Maximize2 className="h-5 w-5 skew-x-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('profile')}
              aria-label="Open Student Profile and Lore"
              title="Profile & Lore"
              className="flex h-11 w-11 -skew-x-6 cursor-pointer items-center justify-center rounded-md border border-[var(--border-default)] bg-[var(--surface-card)]/95 text-[var(--text-primary)] shadow-md transition-colors hover:bg-[var(--surface-subtle)] hover:text-[var(--brand-cyan)]"
            >
              <BookOpen className="h-5 w-5 skew-x-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Restore UI pill when Clean Portrait View is active */}
      {cleanView && (
        <button
          type="button"
          onClick={onToggleCleanView}
          className="absolute bottom-3 left-3 z-20 cursor-pointer rounded-full bg-[var(--ba-navy-900)]/80 px-3.5 py-1.5 text-xs font-bold text-white shadow-md backdrop-blur-xs hover:bg-[var(--ba-navy-900)]"
        >
          Show HUD
        </button>
      )}
    </div>
  );
}
