import type { TerrainRank } from '../../types/student';

const RANK_COLORS: Record<TerrainRank, string> = {
  SS: 'bg-[#00AEEF] text-white border-[#0284C7]',
  S: 'bg-[#22C55E] text-white border-[#16A34A]',
  A: 'bg-[#84CC16] text-[#1B2B44] border-[#65A30D]',
  B: 'bg-[#FACC15] text-[#1B2B44] border-[#CA8A04]',
  C: 'bg-[#FB923C] text-white border-[#EA580C]',
  D: 'bg-[#EF4444] text-white border-[#DC2626]',
};

interface TerrainBadgeProps {
  label: 'Urban' | 'Outdoor' | 'Indoor';
  rank: TerrainRank;
}

export function TerrainBadge({ label, rank }: TerrainBadgeProps) {
  return (
    <div className="flex items-center justify-between gap-2 rounded-md border border-[#DCE5F0] bg-[#F8FBFF] px-2.5 py-1.5">
      <span className="text-xs font-semibold text-[#4B607F]">{label}</span>
      <span
        className={`inline-flex min-w-7 items-center justify-center rounded border px-1.5 py-0.5 text-xs font-black ${RANK_COLORS[rank]}`}
      >
        {rank}
      </span>
    </div>
  );
}
