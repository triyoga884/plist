import type { Student } from '../../types/student';
import { TerrainBadge } from '../common/TerrainBadge';
import { AttackTypeBadge, DefenseTypeBadge } from '../common/TypeBadge';

interface InfoTabProps {
  student: Student;
}

export function InfoTab({ student }: InfoTabProps) {
  const { stats, terrain, skills, equipment, uniqueWeapon, bondGear } = student;

  const statRows: Array<{ label: string; value: string }> = [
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
    { label: 'CC Power / Res', value: `${stats.ccPower} / ${stats.ccResistance}` },
  ];

  const skillSummary = `${skills.ex.level} / ${skills.basic.level} / ${skills.enhanced.level} / ${skills.sub.level}`;
  const gearSummary = equipment.map((g) => (g.tier > 0 ? `T${g.tier}` : '-')).join(' / ');

  return (
    <div className="space-y-5">
      {/* Combat Profile Summary */}
      <div className="rounded-xl border border-[#DCE5F0] bg-[#F8FBFF] p-4">
        <h2 className="mb-3 text-xs font-black tracking-wider text-[#5A6F8E] uppercase">
          Combat Summary
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg border border-[#DCE5F0] bg-white p-2.5">
            <div className="text-[11px] font-bold text-[#6A809E]">Role</div>
            <div className="mt-1 text-sm font-black text-[#1B2B44]">{student.role}</div>
          </div>
          <div className="rounded-lg border border-[#DCE5F0] bg-white p-2.5">
            <div className="text-[11px] font-bold text-[#6A809E]">Position</div>
            <div className="mt-1 text-sm font-black text-[#1B2B44]">
              {student.position}
            </div>
          </div>
          <div className="rounded-lg border border-[#DCE5F0] bg-white p-2.5">
            <div className="text-[11px] font-bold text-[#6A809E]">Attack Type</div>
            <div className="mt-1">
              <AttackTypeBadge type={student.attackType} />
            </div>
          </div>
          <div className="rounded-lg border border-[#DCE5F0] bg-white p-2.5">
            <div className="text-[11px] font-bold text-[#6A809E]">Defense Armor</div>
            <div className="mt-1">
              <DefenseTypeBadge type={student.defenseType} />
            </div>
          </div>
        </div>

        {/* Terrain Affinities */}
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          <TerrainBadge label="Urban" rank={terrain.urban} />
          <TerrainBadge label="Outdoor" rank={terrain.outdoor} />
          <TerrainBadge label="Indoor" rank={terrain.indoor} />
        </div>
      </div>

      {/* Progression Quick Summary */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <div className="rounded-lg border border-[#DCE5F0] bg-white px-3 py-2.5">
          <div className="text-[10px] font-bold tracking-wider text-[#6A809E] uppercase">
            Skills
          </div>
          <div className="mt-0.5 font-mono text-sm font-black text-[#1B2B44]">
            {skillSummary}
          </div>
        </div>
        <div className="rounded-lg border border-[#DCE5F0] bg-white px-3 py-2.5">
          <div className="text-[10px] font-bold tracking-wider text-[#6A809E] uppercase">
            Gear Tiers
          </div>
          <div className="mt-0.5 font-mono text-sm font-black text-[#1B2B44]">
            {gearSummary}
          </div>
        </div>
        <div className="rounded-lg border border-[#DCE5F0] bg-white px-3 py-2.5">
          <div className="text-[10px] font-bold tracking-wider text-[#6A809E] uppercase">
            Unique Weapon
          </div>
          <div className="mt-0.5 text-sm font-black text-[#0284C7]">
            {uniqueWeapon.unlocked
              ? `UE${uniqueWeapon.level} (★${uniqueWeapon.stars})`
              : 'Locked'}
          </div>
        </div>
        <div className="rounded-lg border border-[#DCE5F0] bg-white px-3 py-2.5">
          <div className="text-[10px] font-bold tracking-wider text-[#6A809E] uppercase">
            Bond Gear
          </div>
          <div className="mt-0.5 text-sm font-black text-[#1B2B44]">
            {bondGear?.unlocked ? `Tier ${bondGear.tier}` : 'None'}
          </div>
        </div>
      </div>

      {/* Detailed Stats Grid */}
      <div>
        <h2 className="mb-2.5 text-xs font-black tracking-wider text-[#5A6F8E] uppercase">
          Detailed Combat Stats
        </h2>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {statRows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-lg border border-[#DCE5F0] bg-white px-3.5 py-2"
            >
              <span className="text-xs font-bold text-[#5A6F8E]">{row.label}</span>
              <span className="font-mono text-sm font-black text-[#1B2B44]">
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
