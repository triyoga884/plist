import type { Student } from '../../types/student';
import { TerrainBadge } from '../common/TerrainBadge';
import { AttackTypeBadge, DefenseTypeBadge } from '../common/TypeBadge';

interface InfoTabProps {
  student: Student;
}

export function InfoTab({ student }: InfoTabProps) {
  const { terrain, skills, equipment, uniqueWeapon, bondGear } = student;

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
    </div>
  );
}
