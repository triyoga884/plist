import { Sparkles, Zap } from 'lucide-react';
import type { Student, StudentSkill } from '../../types/student';

interface SkillsTabProps {
  student: Student;
}

interface SkillRow {
  tag: string;
  accent: string;
  skill: StudentSkill;
}

export function SkillsTab({ student }: SkillsTabProps) {
  const rows: SkillRow[] = [
    { tag: 'EX Skill', accent: 'bg-[#128AFA] text-white', skill: student.skills.ex },
    { tag: 'Basic Skill', accent: 'bg-[#2B3E5A] text-white', skill: student.skills.basic },
    {
      tag: 'Enhanced Skill',
      accent: 'bg-[#0EA5E9] text-white',
      skill: student.skills.enhanced,
    },
    { tag: 'Sub Skill', accent: 'bg-[#4B607F] text-white', skill: student.skills.sub },
  ];

  return (
    <div className="space-y-3">
      {rows.map(({ tag, accent, skill }) => {
        const isMax = skill.level >= skill.maxLevel;
        return (
          <div
            key={tag}
            className="rounded-xl border border-[var(--border-default)] bg-[var(--surface-card)] p-4 shadow-2xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`-skew-x-12 rounded-xs px-2.5 py-0.5 text-[11px] font-black uppercase ${accent}`}
                >
                  <span className="inline-block skew-x-12">{tag}</span>
                </span>
                <h3 className="text-sm font-black text-[var(--text-primary)]">
                  {skill.name}
                </h3>
                {skill.upgraded && (
                  <span className="inline-flex items-center gap-0.5 rounded bg-[var(--brand-cyan)]/15 px-1.5 py-0.5 text-[10px] font-extrabold text-[var(--brand-cyan)]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    {skill.upgradeSource === 'UE2' ? 'UE★2+' : 'Bond T2+'}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {typeof skill.cost === 'number' && (
                  <span className="inline-flex items-center gap-1 rounded bg-amber-500/15 px-2 py-0.5 text-xs font-black text-amber-500">
                    <Zap className="h-3 w-3 fill-amber-400 text-amber-500" aria-hidden="true" />
                    COST {skill.cost}
                  </span>
                )}
                <span
                  className={`rounded px-2 py-0.5 font-mono text-xs font-black ${
                    isMax
                      ? 'bg-[var(--ba-gold-500)] text-[#17253A]'
                      : 'bg-[var(--surface-subtle)] text-[var(--text-primary)]'
                  }`}
                >
                  {isMax ? 'MAX' : `Lv.${skill.level}`}
                </span>
              </div>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed font-medium text-[var(--text-secondary)]">
              {skill.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
