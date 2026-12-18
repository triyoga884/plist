import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { Student } from '../../types/student';
import { TerrainMoodFace } from '../common/TerrainMoodFace';

interface DetailedStatsModalProps {
  student: Student;
  open: boolean;
  onClose: () => void;
}

export function DetailedStatsModal({
  student,
  open,
  onClose,
}: DetailedStatsModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [open, onClose]);

  if (!open) return null;

  const { stats, terrain } = student;
  const rows = [
    { label: 'Max HP', value: stats.hp.toLocaleString() },
    { label: 'ATK', value: stats.atk.toLocaleString() },
    { label: 'DEF', value: stats.def.toLocaleString() },
    { label: 'Healing', value: stats.healing.toLocaleString() },
    { label: 'Accuracy', value: stats.accuracy.toLocaleString() },
    { label: 'Evasion', value: stats.evasion.toLocaleString() },
    { label: 'CRIT', value: stats.crit.toLocaleString() },
    { label: 'CRIT DMG', value: `${(stats.critDmg / 100).toFixed(0)}%` },
    { label: 'Stability', value: stats.stability.toLocaleString() },
    { label: 'Attack Range', value: stats.range.toLocaleString() },
    { label: 'Cost Recovery', value: stats.costRecovery.toLocaleString() },
    { label: 'CC Power', value: stats.ccPower.toLocaleString() },
    { label: 'CC Resistance', value: stats.ccResistance.toLocaleString() },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--ba-navy-900)]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detailed-stats-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--surface-card)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-[var(--surface-navy)] px-5 py-3.5 text-white">
          <div>
            <h2 id="detailed-stats-title" className="text-base font-extrabold tracking-tight">
              Detailed Combat Stats
            </h2>
            <p className="text-xs font-medium text-[#B8D4F5]">
              {student.name}
              {student.variant ? ` (${student.variant})` : ''} · Lv.{student.level}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close detailed stats"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[75vh] space-y-4 overflow-y-auto p-5">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {rows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-lg border border-[var(--border-default)] bg-[var(--surface-canvas)] px-3.5 py-2"
              >
                <span className="text-xs font-bold text-[var(--text-secondary)]">
                  {row.label}
                </span>
                <span className="font-mono text-sm font-extrabold text-[var(--text-primary)]">
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-[var(--border-default)] bg-[var(--surface-subtle)]/60 p-3.5">
            <div className="mb-2 text-[11px] font-extrabold tracking-wider text-[var(--text-secondary)] uppercase">
              Terrain Affinity
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  ['Urban', terrain.urban],
                  ['Outdoor', terrain.outdoor],
                  ['Indoor', terrain.indoor],
                ] as const
              ).map(([label, rank]) => (
                <div
                  key={label}
                  className="flex items-center justify-between rounded-lg border border-[var(--border-default)] bg-[var(--surface-card)] px-3 py-2"
                >
                  <div>
                    <div className="text-[11px] font-bold text-[var(--text-secondary)]">
                      {label}
                    </div>
                    <div className="font-mono text-xs font-black text-[var(--text-primary)]">
                      Rank {rank}
                    </div>
                  </div>
                  <TerrainMoodFace rank={rank} size="md" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
