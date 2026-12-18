import type { TerrainRank } from '../../types/student';

interface TerrainMoodFaceProps {
  rank: TerrainRank;
  size?: 'sm' | 'md';
}

/**
 * Vector-only Blue Archive in-game terrain mood faces (SS -> D).
 * Follows ui-ux-pro-max vector icon discipline (no emojis).
 */
export function TerrainMoodFace({ rank, size = 'md' }: TerrainMoodFaceProps) {
  const dim = size === 'sm' ? 'h-5 w-5' : 'h-6 w-6';

  switch (rank) {
    case 'SS':
      return (
        <svg
          viewBox="0 0 28 28"
          className={dim}
          role="img"
          aria-label="Terrain Rank SS"
        >
          <circle cx="14" cy="14" r="12.5" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
          <path d="M8.5 11.5 L10 9 L11.5 11.5 L10 14 Z" fill="#FFFFFF" />
          <path d="M16.5 11.5 L18 9 L19.5 11.5 L18 14 Z" fill="#FFFFFF" />
          <path
            d="M9 17 Q14 22 19 17"
            fill="none"
            stroke="#0F172A"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'S':
      return (
        <svg
          viewBox="0 0 28 28"
          className={dim}
          role="img"
          aria-label="Terrain Rank S"
        >
          <circle cx="14" cy="14" r="12.5" fill="#7CE08A" stroke="#22A046" strokeWidth="2" />
          <circle cx="9.8" cy="11.5" r="1.7" fill="#17253A" />
          <circle cx="18.2" cy="11.5" r="1.7" fill="#17253A" />
          <path
            d="M9.5 16.5 Q14 21 18.5 16.5"
            fill="none"
            stroke="#17253A"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'A':
      return (
        <svg
          viewBox="0 0 28 28"
          className={dim}
          role="img"
          aria-label="Terrain Rank A"
        >
          <circle cx="14" cy="14" r="12.5" fill="#B5E86A" stroke="#65A30D" strokeWidth="2" />
          <circle cx="9.8" cy="11.5" r="1.7" fill="#17253A" />
          <circle cx="18.2" cy="11.5" r="1.7" fill="#17253A" />
          <path
            d="M10 17 Q14 19.8 18 17"
            fill="none"
            stroke="#17253A"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'B':
      return (
        <svg
          viewBox="0 0 28 28"
          className={dim}
          role="img"
          aria-label="Terrain Rank B"
        >
          <circle cx="14" cy="14" r="12.5" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
          <circle cx="9.8" cy="11.8" r="1.7" fill="#17253A" />
          <circle cx="18.2" cy="11.8" r="1.7" fill="#17253A" />
          <line
            x1="10"
            y1="17.8"
            x2="18"
            y2="17.8"
            stroke="#17253A"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'C':
      return (
        <svg
          viewBox="0 0 28 28"
          className={dim}
          role="img"
          aria-label="Terrain Rank C"
        >
          <circle cx="14" cy="14" r="12.5" fill="#FDBA74" stroke="#EA580C" strokeWidth="2" />
          <circle cx="9.8" cy="12" r="1.7" fill="#17253A" />
          <circle cx="18.2" cy="12" r="1.7" fill="#17253A" />
          <path
            d="M10 19 Q14 16 18 19"
            fill="none"
            stroke="#17253A"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'D':
    default:
      return (
        <svg
          viewBox="0 0 28 28"
          className={dim}
          role="img"
          aria-label="Terrain Rank D"
        >
          <circle cx="14" cy="14" r="12.5" fill="#F87171" stroke="#B91C1C" strokeWidth="2" />
          <path d="M8 9.5 L12 11.5" stroke="#17253A" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M20 9.5 L16 11.5" stroke="#17253A" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="10" cy="13" r="1.5" fill="#17253A" />
          <circle cx="18" cy="13" r="1.5" fill="#17253A" />
          <path
            d="M9.5 19.5 Q14 15.8 18.5 19.5"
            fill="none"
            stroke="#17253A"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
