import type { Student } from '../../types/student';

export const airiBand: Student = {
  slug: 'airi-band',
  name: 'Airi',
  variant: 'Band',
  owned: true,
  pinned: true,
  isLimited: false,
  school: 'Trinity',
  club: 'After-School Sweets Club',
  weaponType: 'SMG',
  squad: 'Striker',
  role: 'Dealer',
  position: 'Front',
  attackType: 'Explosive',
  defenseType: 'Special',
  baseRarity: 1,
  currentStars: 4,
  level: 90,
  maxLevel: 90,
  bondRank: 20,
  terrain: {
    urban: 'B',
    outdoor: 'S',
    indoor: 'D',
  },
  assets: {
    avatar: '/images/students/airi-band/avatar.png',
    portrait: '/images/students/airi-band/portrait.png',
  },
  skills: {
    ex: {
      name: 'Keyboard Solo of Mint',
      level: 5,
      maxLevel: 5,
      cost: 3,
      description:
        'Increases own Attack Speed by 52.8% and Explosive Effectiveness by 49.4% for 35s. Grants 1 stack of Sugar Rush (up to 3 stacks).',
    },
    basic: {
      name: 'Sweet Rhythm',
      level: 7,
      maxLevel: 10,
      description:
        'Every 30s, deals 312% of ATK as DMG to 1 enemy and increases own CRIT by 21.4% for 20s.',
    },
    enhanced: {
      name: 'Mint Choco Harmony',
      level: 7,
      maxLevel: 10,
      description:
        'Increases ATK by 21.8% and boosts Attack Speed slightly during Sugar Rush.',
    },
    sub: {
      name: 'Encore Performance',
      level: 7,
      maxLevel: 10,
      description:
        'When firing Normal Attacks while Sugar Rush is active, deals additional 46.5% of ATK as Explosive DMG.',
    },
  },
  equipment: [
    {
      slot: 1,
      category: 'Hat',
      tier: 8,
      level: 60,
      bonusSummary: 'ATK +40%, CRIT DMG +1800',
    },
    {
      slot: 2,
      category: 'Hairpin',
      tier: 4,
      level: 40,
      bonusSummary: 'Max HP +2800, CC RES +18%',
    },
    {
      slot: 3,
      category: 'Charm',
      tier: 8,
      level: 60,
      bonusSummary: 'CRIT RES +360, CC RES +38%',
    },
  ],
  uniqueWeapon: {
    unlocked: false,
    name: 'Fresh Mint',
    stars: 1,
    level: 1,
    maxLevel: 30,
    ue2Effect: 'Unlocks Enhanced Skill+ at Unique Weapon ★2.',
    ue3Terrain: 'Outdoor',
    ue3TerrainRank: 'SS',
  },
  profile: {
    fullName: 'Kurimura Airi',
    age: '15',
    birthday: 'January 30',
    height: '160 cm',
    hobbies: 'Eating mint chocolate ice cream, playing keyboard',
    cv: 'Natsumi Sugimura',
    illustrator: 'mimo',
    quote:
      "I'm a little nervous performing on stage, Sensei... but with everyone in Sugar Rush, I'll give it my best!",
    bio: 'A kind and gentle member of Trinity General School’s After-School Sweets Club, stepping onto the live stage as the keyboardist of the band "Sugar Rush" in her oversized denim jacket.',
  },
};
