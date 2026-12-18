import type { AttackType, DefenseType, SquadType } from '../../types/student';
import { SkewBadge } from './SkewBadge';

const ATTACK_STYLES: Record<AttackType, string> = {
  Explosive: 'bg-[#A70C19] text-white',
  Piercing: 'bg-[#BF8800] text-white',
  Mystic: 'bg-[#216F9C] text-white',
  Sonic: 'bg-[#9431A5] text-white',
};

const DEFENSE_STYLES: Record<DefenseType, string> = {
  Light: 'bg-[#A70C19] text-white',
  Heavy: 'bg-[#BF8800] text-white',
  Special: 'bg-[#216F9C] text-white',
  Elastic: 'bg-[#9431A5] text-white',
  Composite: 'bg-[#1B7E68] text-white',
};

const SQUAD_STYLES: Record<SquadType, string> = {
  Striker: 'bg-[#D9433B] text-white',
  Special: 'bg-[#1F78D1] text-white',
};

export const ATTACK_DOT_COLORS: Record<AttackType, string> = {
  Explosive: 'bg-[#A70C19]',
  Piercing: 'bg-[#BF8800]',
  Mystic: 'bg-[#216F9C]',
  Sonic: 'bg-[#9431A5]',
};

export const DEFENSE_DOT_COLORS: Record<DefenseType, string> = {
  Light: 'bg-[#A70C19]',
  Heavy: 'bg-[#BF8800]',
  Special: 'bg-[#216F9C]',
  Elastic: 'bg-[#9431A5]',
  Composite: 'bg-[#1B7E68]',
};

export function AttackTypeBadge({ type }: { type: AttackType }) {
  return <SkewBadge className={ATTACK_STYLES[type]}>{type}</SkewBadge>;
}

export function DefenseTypeBadge({ type }: { type: DefenseType }) {
  return <SkewBadge className={DEFENSE_STYLES[type]}>{type}</SkewBadge>;
}

export function SquadTypeBadge({ type }: { type: SquadType }) {
  return <SkewBadge className={SQUAD_STYLES[type]}>{type}</SkewBadge>;
}
