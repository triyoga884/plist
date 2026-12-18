import { Award, ShieldCheck, Star, Wrench } from 'lucide-react';
import type { Student } from '../../types/student';

interface EquipmentTabProps {
  student: Student;
}

export function EquipmentTab({ student }: EquipmentTabProps) {
  const { equipment, uniqueWeapon, bondGear } = student;

  return (
    <div className="space-y-5">
      {/* 3 Standard Equipment Slots */}
      <div>
        <h2 className="mb-2.5 flex items-center gap-1.5 text-xs font-black tracking-wider text-[var(--text-secondary)] uppercase">
          <Wrench className="h-3.5 w-3.5 text-[var(--brand-cyan)]" aria-hidden="true" />
          Standard Equipment
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {equipment.map((item) => (
            <div
              key={item.slot}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-default)] bg-[var(--surface-card)] p-3.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[var(--text-secondary)]">
                  Slot {item.slot}
                </span>
                <span className="rounded bg-[var(--surface-navy)] px-2 py-0.5 font-mono text-xs font-black text-white">
                  {item.tier > 0 ? `T${item.tier} · Lv.${item.level}` : 'Empty'}
                </span>
              </div>
              <div className="mt-2 text-base font-black text-[var(--text-primary)]">
                {item.category}
              </div>
              <div className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                {item.bonusSummary}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Unique Weapon (UE) */}
      <div className="rounded-xl border border-[var(--brand-cyan)]/40 bg-[var(--surface-card)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[var(--brand-cyan)]" aria-hidden="true" />
            <h2 className="text-xs font-black tracking-wider text-[var(--brand-cyan)] uppercase">
              Unique Weapon
            </h2>
          </div>

          {uniqueWeapon.unlocked ? (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-0.5 rounded bg-[var(--brand-cyan)]/15 px-2 py-0.5 text-xs font-black text-[var(--brand-cyan)]">
                {Array.from({ length: uniqueWeapon.stars }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-3 w-3 fill-[var(--ba-cyan-400)] text-[var(--brand-cyan)]"
                    aria-hidden="true"
                  />
                ))}
              </span>
              <span className="rounded bg-[var(--brand-sky)] px-2 py-0.5 font-mono text-xs font-black text-white">
                Lv.{uniqueWeapon.level}/{uniqueWeapon.maxLevel}
              </span>
            </div>
          ) : (
            <span className="rounded bg-[var(--surface-subtle)] px-2 py-0.5 text-xs font-bold text-[var(--text-secondary)]">
              Not Unlocked (Requires ★5)
            </span>
          )}
        </div>

        <div className="mt-2 text-base font-black text-[var(--text-primary)]">
          {uniqueWeapon.name}
        </div>

        {uniqueWeapon.unlocked && (
          <div className="mt-3 space-y-2.5">
            {(uniqueWeapon.bonusHp || uniqueWeapon.bonusAtk || uniqueWeapon.bonusHealing) && (
              <div className="flex flex-wrap gap-2 text-xs font-bold">
                {uniqueWeapon.bonusHp && (
                  <span className="rounded border border-[var(--border-default)] bg-[var(--surface-canvas)] px-2.5 py-1 text-[var(--text-primary)]">
                    HP +{uniqueWeapon.bonusHp.toLocaleString()}
                  </span>
                )}
                {uniqueWeapon.bonusAtk && (
                  <span className="rounded border border-[var(--border-default)] bg-[var(--surface-canvas)] px-2.5 py-1 text-[var(--text-primary)]">
                    ATK +{uniqueWeapon.bonusAtk.toLocaleString()}
                  </span>
                )}
                {uniqueWeapon.bonusHealing && (
                  <span className="rounded border border-[var(--border-default)] bg-[var(--surface-canvas)] px-2.5 py-1 text-[var(--text-primary)]">
                    Healing +{uniqueWeapon.bonusHealing.toLocaleString()}
                  </span>
                )}
              </div>
            )}

            {uniqueWeapon.ue2Effect && (
              <div className="rounded-lg border border-[var(--border-default)] bg-[var(--surface-canvas)] p-2.5 text-xs font-medium text-[var(--text-secondary)]">
                <strong className="text-[var(--brand-cyan)]">UE ★2:</strong>{' '}
                {uniqueWeapon.ue2Effect}
              </div>
            )}

            {uniqueWeapon.ue3Terrain && (
              <div className="rounded-lg border border-[var(--border-default)] bg-[var(--surface-canvas)] p-2.5 text-xs font-medium text-[var(--text-secondary)]">
                <strong className="text-[var(--brand-cyan)]">UE ★3:</strong> Enhances{' '}
                <strong className="text-[var(--text-primary)]">
                  {uniqueWeapon.ue3Terrain}
                </strong>{' '}
                terrain affinity to{' '}
                <strong className="text-[var(--text-primary)]">
                  {uniqueWeapon.ue3TerrainRank}
                </strong>
                .
              </div>
            )}
          </div>
        )}
      </div>

      {/* Favorite Item / Bond Gear */}
      <div className="rounded-xl border border-[var(--border-default)] bg-[var(--surface-card)] p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-[var(--ba-pink-400)]" aria-hidden="true" />
            <h2 className="text-xs font-black tracking-wider text-[var(--text-secondary)] uppercase">
              Favorite Item (Bond Gear)
            </h2>
          </div>
          {bondGear?.unlocked && (
            <span className="rounded bg-pink-500/15 px-2 py-0.5 text-xs font-black text-pink-500">
              Tier {bondGear.tier}
            </span>
          )}
        </div>

        {bondGear?.unlocked ? (
          <div className="mt-2 space-y-1.5">
            <div className="text-sm font-black text-[var(--text-primary)]">
              {bondGear.name}
            </div>
            <div className="text-xs font-bold text-[var(--brand-cyan)]">
              {bondGear.bonusStat}
            </div>
            {bondGear.t2Effect && (
              <p className="text-xs font-medium text-[var(--text-secondary)]">
                {bondGear.t2Effect}
              </p>
            )}
          </div>
        ) : (
          <p className="mt-2 text-xs font-medium text-[var(--text-secondary)]">
            No Favorite Item equipped or released for this student.
          </p>
        )}
      </div>
    </div>
  );
}
