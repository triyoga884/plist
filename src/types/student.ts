export type SquadType = 'Striker' | 'Special';
export type AttackType = 'Explosive' | 'Piercing' | 'Mystic' | 'Sonic';
export type DefenseType = 'Light' | 'Heavy' | 'Special' | 'Elastic' | 'Composite';
export type CombatRole =
  | 'Tank'
  | 'Dealer'
  | 'Healer'
  | 'Support'
  | 'Tactical Support';
export type PositionType = 'Front' | 'Middle' | 'Back';
export type TerrainRank = 'SS' | 'S' | 'A' | 'B' | 'C' | 'D';

export type SchoolName =
  | 'Abydos'
  | 'Gehenna'
  | 'Trinity'
  | 'Millennium'
  | 'Hyakkiyako'
  | 'Shanhaijing'
  | 'Red Winter'
  | 'Valkyrie'
  | 'Arius'
  | 'SRT'
  | 'Highlander'
  | 'Wildhunt'
  | 'Odyssey'
  | 'Tokiwadai'
  | 'ETC';

export interface StudentStats {
  hp: number;
  atk: number;
  def: number;
  healing: number;
  accuracy: number;
  evasion: number;
  crit: number;
  critDmg: number;
  stability: number;
  range: number;
  costRecovery: number;
  ccPower: number;
  ccResistance: number;
}

export interface StudentSkill {
  name: string;
  level: number;
  maxLevel: 5 | 10;
  cost?: number;
  description: string;
  upgraded?: boolean;
  upgradeSource?: 'UE2' | 'BondGearT2';
}

export interface StudentEquipment {
  slot: 1 | 2 | 3;
  category: string;
  tier: number;
  level: number;
  bonusSummary: string;
}

export interface UniqueWeapon {
  unlocked: boolean;
  name: string;
  stars: 1 | 2 | 3 | 4;
  level: number;
  maxLevel: 30 | 40 | 50 | 60;
  bonusHp?: number;
  bonusAtk?: number;
  bonusHealing?: number;
  ue2Effect?: string;
  ue3Terrain?: 'Urban' | 'Outdoor' | 'Indoor';
  ue3TerrainRank?: TerrainRank;
}

export interface BondGear {
  unlocked: boolean;
  name: string;
  tier: 1 | 2;
  bonusStat: string;
  t2Effect?: string;
}

export interface StudentProfile {
  fullName: string;
  age: string;
  birthday: string;
  height: string;
  hobbies: string;
  cv: string;
  illustrator: string;
  bio: string;
  quote: string;
}

export interface Student {
  slug: string;
  name: string;
  variant?: string;
  pinned?: boolean;
  isLimited?: boolean;
  school: SchoolName;
  club: string;
  weaponType: string;
  squad: SquadType;
  role: CombatRole;
  position: PositionType;
  attackType: AttackType;
  defenseType: DefenseType;
  baseRarity: 1 | 2 | 3;
  currentStars: 1 | 2 | 3 | 4 | 5;
  level: number;
  maxLevel?: number;
  bondRank: number;
  terrain: {
    urban: TerrainRank;
    outdoor: TerrainRank;
    indoor: TerrainRank;
  };
  assets: {
    avatar: string;
    portrait: string;
  };
  stats: StudentStats;
  skills: {
    ex: StudentSkill;
    basic: StudentSkill;
    enhanced: StudentSkill;
    sub: StudentSkill;
  };
  equipment: [StudentEquipment, StudentEquipment, StudentEquipment];
  uniqueWeapon: UniqueWeapon;
  bondGear?: BondGear;
  profile: StudentProfile;
}

export interface SenseiProfile {
  senseiName: string;
  level: number;
  server: 'Global' | 'JP' | 'KR' | 'TW';
  clubName?: string;
  tagline: string;
}
