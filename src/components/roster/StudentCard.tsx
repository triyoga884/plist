import { Heart, Lock, Pin, Sparkles } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import type { Student } from '../../types/student';
import { StarDisplay } from '../common/StarDisplay';
import { ATTACK_DOT_COLORS, DEFENSE_DOT_COLORS } from '../common/TypeBadge';

interface StudentCardProps {
  student: Student;
}

function formatSkillLevel(level: number, maxLevel: number) {
  return level >= maxLevel ? 'M' : String(level);
}

export function StudentCard({ student }: StudentCardProps) {
  const location = useLocation();
  const isOwned = student.owned !== false;
  const skillSlots = [
    { label: 'EX', value: formatSkillLevel(student.skills.ex.level, student.skills.ex.maxLevel) },
    { label: 'B', value: formatSkillLevel(student.skills.basic.level, student.skills.basic.maxLevel) },
    { label: 'E', value: formatSkillLevel(student.skills.enhanced.level, student.skills.enhanced.maxLevel) },
    { label: 'S', value: formatSkillLevel(student.skills.sub.level, student.skills.sub.maxLevel) },
  ];

  return (
    <Link
      to={`/student/${student.slug}`}
      state={{ fromSearch: location.search }}
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-[var(--border-default)] bg-[var(--surface-card)] shadow-xs transition-all duration-150 hover:border-[var(--brand-cyan)] hover:shadow-lg ${
        student.isLimited ? 'ba-limited-card' : ''
      } ${!isOwned ? 'opacity-80 hover:opacity-100' : ''}`}
    >
      {/* Portrait Area */}
      <div
        className={`relative aspect-[4/4.6] w-full overflow-hidden bg-[var(--surface-subtle)] ${
          student.isLimited ? 'ba-limited-sheen' : ''
        }`}
      >
        <img
          src={student.assets.avatar}
          alt={`${student.name}${student.variant ? ` (${student.variant})` : ''}`}
          loading="lazy"
          className={`h-full w-full object-cover object-top transition-all duration-300 group-hover:scale-105 ${
            !isOwned ? 'grayscale group-hover:grayscale-0' : ''
          }`}
        />

        {/* Top-left Squad & Level */}
        <div className="absolute top-2 left-2 flex flex-col items-start gap-1">
          <span
            className={`-skew-x-12 rounded-xs px-1.5 py-0.5 text-[10px] font-black tracking-wide text-white uppercase shadow-xs ${
              student.squad === 'Striker'
                ? 'bg-[var(--ba-striker-red)]'
                : 'bg-[var(--ba-special-blue)]'
            }`}
          >
            <span className="inline-block skew-x-12">{student.squad}</span>
          </span>
          {isOwned ? (
            <span className="rounded bg-[var(--ba-navy-900)]/85 px-1.5 py-0.5 font-mono text-[11px] font-extrabold text-white backdrop-blur-xs">
              Lv.{student.level}
            </span>
          ) : (
            <span className="inline-flex items-center gap-0.5 rounded bg-slate-800/90 px-1.5 py-0.5 text-[10px] font-black tracking-wide text-slate-200 uppercase backdrop-blur-xs">
              <Lock className="h-2.5 w-2.5" aria-hidden="true" />
              Unowned
            </span>
          )}
          {student.isLimited && (
            <span className="ba-limited-badge inline-flex -skew-x-12 items-center gap-0.5 rounded-xs px-1.5 py-0.5 text-[9px] font-black tracking-wider text-white uppercase">
              <span className="inline-flex skew-x-12 items-center gap-0.5">
                <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                Limited
              </span>
            </span>
          )}
        </div>

        {/* Top-right ATK / DEF Pips + Pinned */}
        <div className="absolute top-2 right-2 flex flex-col items-end gap-1">
          <div
            className="flex flex-col gap-1 rounded bg-white/92 p-1 shadow-xs"
            title={`ATK: ${student.attackType} | DEF: ${student.defenseType}`}
          >
            <span
              className={`h-2.5 w-2.5 rounded-full ${ATTACK_DOT_COLORS[student.attackType]}`}
            />
            <span
              className={`h-2.5 w-2.5 rounded-xs ${DEFENSE_DOT_COLORS[student.defenseType]}`}
            />
          </div>
          {student.pinned && (
            <span
              title="Pinned Student"
              className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--surface-navy)]/85 text-white shadow-xs"
            >
              <Pin className="h-3 w-3" aria-hidden="true" />
            </span>
          )}
        </div>

        {/* Bottom gradient + Name + Bond */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[var(--ba-navy-900)]/92 via-[var(--ba-navy-900)]/45 to-transparent px-2.5 pt-8 pb-2 text-white">
          <div className="min-w-0">
            <div className="truncate text-sm font-extrabold leading-tight">
              {student.name}
            </div>
            {student.variant && (
              <div className="truncate text-[11px] font-bold text-[#9DD6FF]">
                ({student.variant})
              </div>
            )}
          </div>
          {isOwned && (
            <span className="ml-1 inline-flex shrink-0 items-center gap-0.5 rounded bg-white/18 px-1.5 py-0.5 text-[10px] font-bold backdrop-blur-xs">
              <Heart
                className="h-2.5 w-2.5 fill-[var(--ba-pink-400)] text-[var(--ba-pink-400)]"
                aria-hidden="true"
              />
              {student.bondRank}
            </span>
          )}
        </div>
      </div>

      {/* Bottom Progression Strip */}
      <div className="flex flex-col gap-1.5 border-t border-[var(--border-default)] bg-[var(--surface-card)] px-2.5 py-2">
        <div className="flex items-center justify-between gap-1">
          <StarDisplay
            currentStars={student.currentStars}
            ueStars={student.uniqueWeapon.stars}
            ueUnlocked={student.uniqueWeapon.unlocked}
            size="sm"
          />
          <span className="font-mono text-[10px] font-extrabold text-[var(--text-secondary)]">
            {student.weaponType}
          </span>
        </div>
        <div className="flex items-center justify-between text-[11px] font-bold text-[var(--text-secondary)]">
          <span className="truncate">{student.school}</span>
          {!isOwned ? (
            <span className="text-[10px] font-black uppercase text-[var(--text-secondary)]">
              UNOWNED
            </span>
          ) : student.uniqueWeapon.unlocked ? (
            <span className="text-[10px] font-black uppercase tracking-wider text-sky-500">
              UE ★{student.uniqueWeapon.stars}
            </span>
          ) : (
            <span className="text-[10px] font-bold text-[var(--text-secondary)]/75">
              {student.currentStars}★
            </span>
          )}
        </div>
        <div
          className={`grid grid-cols-4 gap-1 pt-0.5 ${!isOwned ? 'opacity-45' : ''}`}
          title={
            isOwned
              ? `Skills: ${skillSlots.map((s) => `${s.label} ${s.value}`).join(' / ')}`
              : 'Unowned'
          }
        >
          {skillSlots.map((slot) => {
            const isMax = isOwned && slot.value === 'M';
            return (
              <div key={slot.label} className="flex flex-col items-center">
                <div
                  className={`ba-hex flex h-6 w-6 items-center justify-center font-mono text-[11px] font-black shadow-xs ${
                    isOwned
                      ? `${ATTACK_DOT_COLORS[student.attackType]} ${isMax ? 'text-amber-200' : 'text-white'}`
                      : 'bg-slate-600 text-slate-200'
                  }`}
                >
                  {isOwned ? slot.value : '-'}
                </div>
                <span className="mt-0.5 text-[9px] font-bold leading-none text-[var(--text-secondary)]">
                  {slot.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </Link>
  );
}
